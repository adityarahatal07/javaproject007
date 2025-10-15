-- Insert Admin (password: admin123)
INSERT IGNORE INTO admin (id, name, username, password) VALUES 
(1, 'System Admin', 'admin', '$2a$10$xqZ8jJXmXZKZQYX5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5');

-- Insert Subjects for all 8 semesters

-- Semester 1
INSERT IGNORE INTO subject (id, name, semester) VALUES 
(1, 'Imperative Programming', 1),
(2, 'Digital Electronics', 1),
(3, 'Operating Systems', 1),
(4, 'Discrete Mathematics', 1),
(5, 'Communication Skills', 1);

-- Semester 2
INSERT IGNORE INTO subject (id, name, semester) VALUES 
(6, 'Object-Oriented Programming', 2),
(7, 'Microprocessor Architecture', 2),
(8, 'Web Programming', 2),
(9, 'Numerical & Statistical Methods', 2),
(10, 'Green Computing', 2);

-- Semester 3
INSERT IGNORE INTO subject (id, name, semester) VALUES 
(11, 'Python Programming', 3),
(12, 'Data Structures', 3),
(13, 'Computer Networks', 3),
(14, 'Database Management Systems', 3),
(15, 'Applied Mathematics', 3);

-- Semester 4
INSERT IGNORE INTO subject (id, name, semester) VALUES 
(16, 'Core Java', 4),
(17, 'Embedded Systems', 4),
(18, 'Statistical Techniques', 4),
(19, 'Software Engineering', 4),
(20, 'Computer Graphics & Animation', 4);

-- Semester 5
INSERT IGNORE INTO subject (id, name, semester) VALUES 
(21, 'Internet of Things', 5),
(22, 'Software Project Management', 5),
(23, 'Artificial Intelligence', 5),
(24, 'Enterprise Java', 5),
(25, 'Advanced Web Programming', 5);

-- Semester 6
INSERT IGNORE INTO subject (id, name, semester) VALUES 
(26, 'Network Security', 6),
(27, 'Mobile Computing', 6),
(28, 'Machine Learning', 6),
(29, 'Cloud Computing', 6),
(30, 'DevOps', 6);

-- Semester 7
INSERT IGNORE INTO subject (id, name, semester) VALUES 
(31, 'Big Data Analytics', 7),
(32, 'Cybersecurity', 7),
(33, 'Blockchain Technology', 7),
(34, 'Advanced Database Systems', 7),
(35, 'IT Project Management', 7);

-- Semester 8
INSERT IGNORE INTO subject (id, name, semester) VALUES 
(36, 'Deep Learning', 8),
(37, 'Distributed Systems', 8),
(38, 'Software Testing', 8),
(39, 'Industry Project', 8),
(40, 'Research Methodology', 8);
