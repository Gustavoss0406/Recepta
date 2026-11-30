ALTER TABLE "assinaturas" ADD COLUMN "pausa_inicio" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "assinaturas" ADD COLUMN "pausa_fim" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "assinaturas" ADD COLUMN "pausa_meses_no_ano" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "assinaturas" ADD COLUMN "pausa_ano" integer;
