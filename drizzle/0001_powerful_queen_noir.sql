CREATE TABLE `gym_records` (
	`id` int AUTO_INCREMENT NOT NULL,
	`collection` varchar(32) NOT NULL,
	`recordId` varchar(80) NOT NULL,
	`payload` json NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `gym_records_id` PRIMARY KEY(`id`),
	CONSTRAINT `gym_records_collection_record_unique` UNIQUE(`collection`,`recordId`)
);
--> statement-breakpoint
ALTER TABLE `users` ADD `gymRole` enum('member','coach') DEFAULT 'member' NOT NULL;