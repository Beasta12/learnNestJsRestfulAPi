# User API Spec

## Register User

Endpoint: POST /api/users

Request Body:

```json
{
  "username": "Khaneddy",
  "password": "rahasia",
  "name": "Eko Khaneddy"
}
```

Response Body (Success):

```json
{
  "data": {
    "username": "Khaneddy",
    "name": "Eko Khaneddy"
  }
}
```

Response Body (Failed):

```json
{
  "errors": "Username already registered"
}
```

## Login User

Endpoint: POST /api/users/login

Request Body:

```json
{
  "username": "Khaneddy",
  "password": "rahasia"
}
```

Response Body (Success):

```json
{
  "data": {
    "username": "Khaneddy",
    "name": "Eko Khaneddy",
    "token": "session_id_generated"
  }
}
```

Response Body (Failed):

```json
{
  "errors": "Username / Password is wrong"
}
```

## Get User

Endpoint: GET /api/users

Headers:

- Authorization: token

Response Body (Success):

```json
{
  "data": {
    "username": "Khaneddy",
    "name": "Eko Khaneddy"
  }
}
```

Response Body (Failed):

```json
{
  "errors": "Unauthorized"
}
```

## Update User

Endpoint: PATCH /api/users/current

Headers:

- Authorization: token

Request Body:

```json
{
  "password": "rahasia", //optional
  "name": "Eko Khaneddy" //optional
}
```

Response Body (Success):

```json
{
  "data": {
    "username": "Khaneddy",
    "name": "Eko Khaneddy"
  }
}
```

Response Body (Failed):

```json
{
  "errors": "Unauthorized"
}
```

## Logout User

Endpoint: DELETE /api/users/current

Header:

- Authorization: token

Response Body (Success):

```json
{
  "data": true
}
```

Response Body (Failed):

```json
{
  "errors": "Unauthorized"
}
```
