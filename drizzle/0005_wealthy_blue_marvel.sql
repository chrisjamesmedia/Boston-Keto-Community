ALTER TABLE `contact_messages` ADD `kind` text DEFAULT 'contact' NOT NULL;--> statement-breakpoint
ALTER TABLE `email_subscribers` ADD `consented_at` text DEFAULT '' NOT NULL;--> statement-breakpoint
UPDATE `email_subscribers` SET `consented_at` = `created_at` WHERE `consented_at` = '' AND `created_at` IS NOT NULL AND `created_at` != '';--> statement-breakpoint
UPDATE `contact_messages` SET `kind` = 'coaching' WHERE `message` LIKE 'Coaching intro request%';
