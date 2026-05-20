USE bookflow;

-- INSERT
INSERT INTO users (name, email, passwordHash, role, emailVerified, createdAt, updatedAt)
VALUES ('Адміністратор BookFlow', 'admin@bookflow.local', 'hashed_password_here', 'admin', TRUE, NOW(), NOW());

INSERT INTO posts (title, content, type, userId, createdAt, updatedAt)
VALUES ('Рекомендована книга', 'Книга для вивчення Node.js та JWT.', 'recommendation', 1, NOW(), NOW());

-- SELECT
SELECT id, name, email, role, emailVerified FROM users;
SELECT posts.id, posts.title, users.email AS author
FROM posts
JOIN users ON posts.userId = users.id;

-- UPDATE
UPDATE users
SET role = 'admin', updatedAt = NOW()
WHERE id = 1;

-- DELETE
DELETE FROM posts
WHERE id = 1;
