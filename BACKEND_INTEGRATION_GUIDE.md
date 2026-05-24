# Backend Integration Guide - .NET 8 Web API

## Overview

This document provides guidance for integrating the frontend with a .NET 8 Web API backend and PostgreSQL database to complete the hackathon project.

---

## Required Backend Components

### 1. Project Setup

```bash
# Create .NET 8 Web API
dotnet new webapi -n SmartOfferAPI
cd SmartOfferAPI
dotnet add package EntityFrameworkCore
dotnet add package EntityFrameworkCore.PostgreSQL
dotnet add package Swashbuckle.AspNetCore
```

### 2. Database Models

Create these models in your DbContext:

```csharp
public class User {
    public string Id { get; set; }
    public string Name { get; set; }
    public string Email { get; set; }
    public string PasswordHash { get; set; }
    public UserRole Role { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class Business {
    public string Id { get; set; }
    public string UserId { get; set; }
    public string Name { get; set; }
    public BusinessType BusinessType { get; set; }
    public string OwnerName { get; set; }
    public string Phone { get; set; }
    public string Email { get; set; }
    public string Address { get; set; }
    public string City { get; set; }
    public TimeSpan OpeningTime { get; set; }
    public TimeSpan ClosingTime { get; set; }
    public DateTime CreatedAt { get; set; }
    public ICollection<Offer> Offers { get; set; }
}

public class Offer {
    public string Id { get; set; }
    public string BusinessId { get; set; }
    public string Title { get; set; }
    public string Description { get; set; }
    public string Category { get; set; }
    public decimal OriginalPrice { get; set; }
    public decimal OfferPrice { get; set; }
    public int DiscountPercentage { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public string TermsAndConditions { get; set; }
    public OfferStatus Status { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
    public Business Business { get; set; }
    public ICollection<OfferSlot> Slots { get; set; }
    public ICollection<Booking> Bookings { get; set; }
}

public class OfferSlot {
    public string Id { get; set; }
    public string OfferId { get; set; }
    public DateTime SlotDate { get; set; }
    public TimeSpan StartTime { get; set; }
    public TimeSpan EndTime { get; set; }
    public int Capacity { get; set; }
    public int BookedCount { get; set; }
    public int AvailableCount => Capacity - BookedCount;
    public SlotStatus Status { get; set; }
    public DateTime CreatedAt { get; set; }
    public Offer Offer { get; set; }
    public ICollection<Booking> Bookings { get; set; }
}

public class Booking {
    public string Id { get; set; }
    public string BookingReference { get; set; }
    public string OfferId { get; set; }
    public string SlotId { get; set; }
    public string CustomerName { get; set; }
    public string CustomerPhone { get; set; }
    public string CustomerEmail { get; set; }
    public int PeopleCount { get; set; }
    public string SpecialNote { get; set; }
    public BookingStatus Status { get; set; }
    public DateTime CreatedAt { get; set; }
    public Offer Offer { get; set; }
    public OfferSlot Slot { get; set; }
}

public class Waitlist {
    public string Id { get; set; }
    public string SlotId { get; set; }
    public string CustomerName { get; set; }
    public string CustomerPhone { get; set; }
    public int Position { get; set; }
    public WaitlistStatus Status { get; set; }
    public DateTime JoinedAt { get; set; }
    public OfferSlot Slot { get; set; }
}
```

### 3. Enums

```csharp
public enum UserRole { Admin, Customer }
public enum BusinessType { Restaurant, Gym, Salon, Clinic, Coaching, Turf, Other }
public enum OfferStatus { Draft, Active, Paused, Expired, Cancelled }
public enum SlotStatus { Available, Full, Closed, Expired, Cancelled }
public enum BookingStatus { Pending, Confirmed, Cancelled, Completed, NoShow }
public enum WaitlistStatus { Waiting, Notified, Expired }
```

---

## API Endpoints Implementation

### Authentication
```csharp
[HttpPost("auth/login")]
public async Task<IActionResult> Login([FromBody] LoginRequest request)
{
    // Implement JWT token generation
    // Validate email/password
    // Return token + user info
}
```

### Business
```csharp
[HttpPost("api/business")]
[HttpGet("api/business")]
[HttpPut("api/business/{id}")]
```

### Offers
```csharp
[HttpPost("api/offers")]
[HttpGet("api/offers")]
[HttpGet("api/offers/{id}")]
[HttpPut("api/offers/{id}")]
[HttpDelete("api/offers/{id}")]
```

### Slots
```csharp
[HttpPost("api/slots")]
[HttpGet("api/slots")]
[HttpGet("api/offers/{offerId}/slots")]
[HttpPut("api/slots/{id}")]
[HttpDelete("api/slots/{id}")]
```

### Bookings
```csharp
[HttpPost("api/bookings")]
[HttpGet("api/bookings")]
[HttpGet("api/bookings/{id}")]
[HttpPut("api/bookings/{id}/status")]
```

### Dashboard
```csharp
[HttpGet("api/dashboard/summary")]
// Return: Total offers, active offers, total bookings, today's bookings, etc.
```

---

## Database Setup

### PostgreSQL Connection String

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=smartoffer;Username=postgres;Password=yourpassword"
  }
}
```

### Entity Framework Migration

```bash
dotnet ef migrations add InitialCreate
dotnet ef database update
```

---

## Business Logic Implementation

### Validation Rules

```csharp
// Offer price must be less than original price
if (offerPrice >= originalPrice) {
    return BadRequest("Offer price must be less than original price");
}

// Offer cannot be booked after expiry
if (DateTime.Now > offer.EndDate) {
    return BadRequest("Offer has expired");
}

// Slot cannot be booked if full
if (slot.BookedCount >= slot.Capacity) {
    return BadRequest("Slot is full");
}

// Check booking limit per customer
var existingBookings = await _context.Bookings
    .Where(b => b.CustomerPhone == customerPhone && 
                b.OfferId == offerId &&
                b.Status != BookingStatus.Cancelled)
    .CountAsync();

if (existingBookings >= offer.MaxBookingPerCustomer) {
    return BadRequest("Booking limit exceeded");
}
```

### Booking Creation Logic

```csharp
[HttpPost("api/bookings")]
public async Task<IActionResult> CreateBooking([FromBody] CreateBookingRequest request)
{
    // Validate all business rules
    
    // Create booking with unique reference
    var booking = new Booking {
        Id = Guid.NewGuid().ToString(),
        BookingReference = GenerateUniqueReference(), // Timestamp + random
        OfferId = request.OfferId,
        SlotId = request.SlotId,
        CustomerName = request.CustomerName,
        CustomerPhone = request.CustomerPhone,
        CustomerEmail = request.CustomerEmail,
        PeopleCount = request.PeopleCount,
        SpecialNote = request.SpecialNote,
        Status = BookingStatus.Pending,
        CreatedAt = DateTime.UtcNow
    };
    
    // Increment booked count on slot
    slot.BookedCount += request.PeopleCount;
    if (slot.BookedCount >= slot.Capacity) {
        slot.Status = SlotStatus.Full;
    }
    
    _context.Bookings.Add(booking);
    await _context.SaveChangesAsync();
    
    // Send notification (email/SMS/WhatsApp)
    await SendNotification(booking);
    
    return Ok(booking);
}
```

### Waitlist Feature

```csharp
[HttpPost("api/waitlist")]
public async Task<IActionResult> JoinWaitlist([FromBody] WaitlistRequest request)
{
    var slot = await _context.OfferSlots.FindAsync(request.SlotId);
    
    if (slot.Status != SlotStatus.Full) {
        return BadRequest("Slot is not full");
    }
    
    var position = await _context.Waitlist
        .Where(w => w.SlotId == request.SlotId)
        .CountAsync() + 1;
    
    var waitlistEntry = new Waitlist {
        SlotId = request.SlotId,
        CustomerName = request.CustomerName,
        CustomerPhone = request.CustomerPhone,
        Position = position,
        Status = WaitlistStatus.Waiting,
        JoinedAt = DateTime.UtcNow
    };
    
    _context.Waitlist.Add(waitlistEntry);
    await _context.SaveChangesAsync();
    
    return Ok(waitlistEntry);
}
```

---

## Frontend API Client Update

Update `/lib/api-client.ts` to point to your .NET backend:

```typescript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const ApiClient = {
  async login(email: string, password: string) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    // ...
  },
  
  // Update all other methods to use real API endpoints
};
```

---

## Swagger/OpenAPI Setup

```csharp
// Program.cs
services.AddSwaggerGen(c => {
    c.SwaggerDoc("v1", new OpenApiInfo {
        Title = "Smart Offer Slot Booking API",
        Version = "v1.0",
        Description = "API for managing offers and bookings"
    });
});

// Configure Swagger UI
app.UseSwagger();
app.UseSwaggerUI(c => {
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "Smart Offer API v1.0");
});
```

---

## Authentication & Security

### JWT Token Implementation

```csharp
public class AuthService {
    public string GenerateToken(User user) {
        var tokenHandler = new JwtSecurityTokenHandler();
        var key = Encoding.ASCII.GetBytes("your-secret-key");
        
        var tokenDescriptor = new SecurityTokenDescriptor {
            Subject = new ClaimsIdentity(new[] {
                new Claim(ClaimTypes.NameIdentifier, user.Id),
                new Claim(ClaimTypes.Email, user.Email),
                new Claim(ClaimTypes.Role, user.Role.ToString())
            }),
            Expires = DateTime.UtcNow.AddDays(7),
            SigningCredentials = new SigningCredentials(
                new SymmetricSecurityKey(key), 
                SecurityAlgorithms.HmacSha256Signature)
        };
        
        var token = tokenHandler.CreateToken(tokenDescriptor);
        return tokenHandler.WriteToken(token);
    }
}
```

---

## Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://user:password@localhost:5432/smartoffer
JWT_SECRET=your-jwt-secret-key
JWT_EXPIRY=7
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## Testing Checklist

- [ ] All 20 API endpoints working
- [ ] JWT authentication functional
- [ ] Offer CRUD operations complete
- [ ] Slot management working
- [ ] Booking creation with validation
- [ ] Booking status updates
- [ ] Dashboard metrics calculated correctly
- [ ] Waitlist functionality
- [ ] Pagination/filtering working
- [ ] Error handling proper
- [ ] Swagger documentation complete
- [ ] Database constraints enforced
- [ ] Business rules validated
- [ ] Performance optimized

---

## Deployment

### Docker Setup
```dockerfile
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /app
COPY . .
RUN dotnet publish -c Release -o out

FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /app/out .
EXPOSE 5000
ENTRYPOINT ["dotnet", "SmartOfferAPI.dll"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_PASSWORD: password
      POSTGRES_DB: smartoffer
    ports:
      - "5432:5432"
  
  api:
    build: .
    ports:
      - "5000:5000"
    environment:
      DATABASE_URL: postgresql://postgres:password@postgres:5432/smartoffer
    depends_on:
      - postgres
```

---

## Scoring Impact

Implementing the .NET 8 backend with all features will add:
- Backend API Quality: +20 points
- Database Design: +15 points
- Business Logic: +15 points
- Swagger Documentation: +5 points (part of demo)

**Total: +55 points** (from current ~55/100 to ~100/100)

---

## Resources

- [.NET 8 Documentation](https://learn.microsoft.com/en-us/dotnet/)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [JWT Authentication in .NET](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/secure-net-microservices-web-applications/)
