CREATE TABLE IF NOT EXISTS `password_recovery_questions` (
  `user_id` int(10) UNSIGNED NOT NULL,
  `question_id` tinyint(3) UNSIGNED NOT NULL,
  `answer_hash` varchar(255) NOT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`user_id`),
  CONSTRAINT `fk_password_recovery_questions_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `password_resets`;
