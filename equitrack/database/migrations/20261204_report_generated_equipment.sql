ALTER TABLE `equipment`
  ADD COLUMN `is_report_generated` tinyint(1) NOT NULL DEFAULT 0 AFTER `description`;

UPDATE `equipment` e
JOIN `reports` r ON r.`equipment_id` = e.`id`
SET e.`is_report_generated` = 1
WHERE e.`asset_tag` REGEXP CONCAT('^RPT-[0-9]{4}-', LPAD(r.`id`, 6, '0'), '(-[A-F0-9]{8})?$');
