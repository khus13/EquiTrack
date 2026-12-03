<?php
final class PasswordRecovery
{
    public static function validQuestionId($value): bool
    {
        return filter_var($value, FILTER_VALIDATE_INT) !== false
            && in_array((int) $value, [1, 2, 3, 4], true);
    }

    public static function normalizeAnswer(string $answer): string
    {
        $answer = preg_replace('/\s+/u', ' ', trim($answer)) ?? '';
        return mb_strtolower($answer, 'UTF-8');
    }

    public static function store(int $userId, int $questionId, string $answer): void
    {
        Database::run('DELETE FROM password_recovery_questions WHERE user_id = ?', [$userId]);
        Database::run(
            'INSERT INTO password_recovery_questions (user_id, question_id, answer_hash) VALUES (?, ?, ?)',
            [$userId, $questionId, password_hash($answer, PASSWORD_DEFAULT)]
        );
    }
}
