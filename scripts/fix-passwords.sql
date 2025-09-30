-- Fix the password hashes for test users
-- This updates the passwords to work with our hashing function

UPDATE bridgh_users 
SET password_hash = 'aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d' 
WHERE email IN ('actionmaker@bridgh.com', 'collaborator@bridgh.com', 'reviewer@bridgh.com');

UPDATE bridgh_users 
SET password_hash = 'ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f' 
WHERE email = 'admin@bridgh.com';

-- Verify the users exist
SELECT email, role, is_verified FROM bridgh_users ORDER BY email;
