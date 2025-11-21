# API Setup and Authentication Documentation

## Overview
This app implements a complete authentication and API management system with token persistence and automatic session handling.

## Architecture

### 1. **API Service Layer** (`src/services/apiClient.js`)
- Base URL: `https://admin.avolin.in/api`
- Axios instance with request/response interceptors
- Automatically injects auth token to all requests
- Handles 401 errors (token expiration)
- Timeout: 10 seconds

### 2. **Authentication Context** (`src/context/AuthContext.jsx`)
Manages:
- User login/logout
- Token storage and retrieval
- User data persistence
- Session restoration on app startup
- Error handling

**Key Methods:**
- `login(username, password)` - API call to `/user/login`
- `logout()` - Clears token and user data
- `getToken()` - Returns current auth token
- `updateUserData(newUserData)` - Updates stored user info

### 3. **API Context** (`src/context/APIContext.jsx`)
Centralized API endpoints organized by feature:

#### User Endpoints
- `getUserProfile()` - GET `/user/profile`
- `updateUserProfile(data)` - PUT `/user/profile`

#### Wallet Endpoints
- `getWalletBalance()` - GET `/wallet/balance`
- `getWalletTransactions(page, limit)` - GET `/wallet/transactions`
- `topupWallet(amount, paymentMethod)` - POST `/wallet/topup`

#### Services Endpoints
- `getServices()` - GET `/services`
- `mobileRecharge(mobile, operator, amount)` - POST `/services/mobile-recharge`
- `payElectricityBill(consumer, amount, billType)` - POST `/services/electricity-bill`

#### Banking Endpoints
- `getBalanceEnquiry()` - GET `/banking/balance-enquiry`
- `moneyTransfer(account, amount, description)` - POST `/banking/money-transfer`

#### QR Code Endpoints
- `generateQRCode(amount, description)` - POST `/qr/generate`
- `getQRTransactions()` - GET `/qr/transactions`

#### Generic Call
- `apiCall(method, endpoint, data, config)` - For custom API calls

## Token Management

### Storage
- Tokens are stored in AsyncStorage (persistent local storage)
- User data is JSON-stringified and stored separately
- Data persists across app sessions

### Automatic Token Injection
Every API request automatically includes:
```
Headers: {
  'Authorization': 'Bearer <token>',
  'Content-Type': 'application/json'
}
```

### Token Expiration Handling
If server returns 401:
1. Token is automatically cleared from storage
2. User is logged out
3. App returns to login screen on next render

## Usage Examples

### Login (in Auth.jsx)
```javascript
const { login } = useContext(AuthContext);

const result = await login('username', 'password');
if (result.success) {
  // Navigate to home
} else {
  console.log(result.error);
}
```

### Using API Endpoints (in any component)
```javascript
const { getWalletBalance, mobileRecharge } = useContext(APIContext);

// Get wallet balance
const balance = await getWalletBalance();
if (balance.success) {
  console.log(balance.data);
}

// Mobile recharge
const recharge = await mobileRecharge('9876543210', 'Airtel', 100);
```

### Logout (from Menu or Profile)
```javascript
const { logout } = useContext(AuthContext);

const handleLogout = async () => {
  await logout();
  // User is automatically redirected to login
};
```

## Session Restoration

On app startup:
1. `AuthContext.useEffect` checks AsyncStorage for existing token
2. If found, restores login state
3. `RootNavigator` conditionally renders Auth or AppStack
4. User stays logged in across app restarts

## Error Handling

All API calls return:
```javascript
{
  success: boolean,
  data?: object,        // Success response
  error?: string        // Error message
}
```

Example error handling:
```javascript
const result = await getWalletBalance();
if (!result.success) {
  Alert.alert('Error', result.error);
}
```

## API Response Format (Expected)

Login endpoint should return:
```json
{
  "success": true,
  "data": {
    "token": "jwt-token-here",
    "user": {
      "id": "user-id",
      "username": "username",
      "email": "email@example.com"
    }
  }
}
```

Other endpoints should follow consistent response format:
```json
{
  "success": true,
  "data": { /* response data */ }
}
```

## Dependencies
- `axios` - HTTP client
- `@react-native-async-storage/async-storage` - Token persistence
- React Navigation - Already installed

## Testing Login Endpoint

The login endpoint expects POST request to:
```
https://admin.avolin.in/api/user/login
```

With payload:
```json
{
  "username": "your-username",
  "password": "your-password"
}
```

## Next Steps

1. Update login endpoint credentials in Auth.jsx
2. Test with actual API
3. Add more endpoints to APIContext as needed
4. Implement token refresh if API supports it
5. Add logout endpoint call in logout function
6. Handle specific error codes from your backend

## Tips

- Always use context hooks: `useContext(AuthContext)` or `useContext(APIContext)`
- Check token status before making API calls
- Handle network errors gracefully
- Add loading states for better UX
- Implement retry logic for failed requests if needed
