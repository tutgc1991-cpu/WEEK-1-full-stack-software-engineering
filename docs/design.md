
# Community Platform - Core Design Document

## 1. User Stories

1. As a visitor, I want to view available communities so that I can discover groups that interest me.
2. As a registered user, I want to create a community so that I can bring people with similar interests together.
3. As a registered user, I want to search for communities by name so that I can find a specific community.
4. As a registered user, I want to join a community so that I can participate in its activities.
5. As a community member, I want to receive notifications so that I can stay informed about community activities.
6. As a community administrator, I want to manage community members so that I can maintain an organized community.
7. As a platform administrator, I want to manage users and communities so that I can maintain the platform.

## 2. Roles

### Platform-Level Roles

- Platform Member: A registered user who can access platform features and participate in communities.
- Platform Administrator: Manages the entire platform, users, and communities.

### Community-Level Roles

- Member: Can participate in community activities.
- Moderator: Can manage community discussions and help maintain community rules.
- Administrator: Can manage community settings, members, and moderators.

## 3. Entities

### 1. User

Represents a person registered on the platform.

Fields:
- id: Unique user identifier.
- name: User's full name.
- email: User's email address.
- password: User's account password.
- role: User's platform role.
- createdAt: Date the user account was created.

### 2. Community

Represents a group created on the platform.

Fields:
- id: Unique community identifier.
- name: Community name.
- description: Description of the community.
- type: Category or type of community.
- createdAt: Date the community was created.

### 3. Membership

Represents a user's membership in a community.

Fields:
- id: Unique membership identifier.
- userId: ID of the user.
- communityId: ID of the community.
- role: User's role within the community.
- joinedAt: Date the user joined.

### 4. Notification

Represents a message or alert sent to a user.

Fields:
- id: Unique notification identifier.
- userId: ID of the receiving user.
- message: Notification message.
- isRead: Whether the notification has been read.
- createdAt: Date the notification was created.

### 5. AuditLog

Records important activities performed on the platform.

Fields:
- id: Unique audit log identifier.
- actorId: ID of the user who performed the action.
- action: Description of the action performed.
- target: Resource affected by the action.
- timestamp: Date and time the action occurred.

## 4. API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/communities | Get all communities |
| GET | /api/communities?search=name | Search communities by name |
| GET | /api/communities/:id | Get one community by ID |
| POST | /api/communities | Create a new community |
