import { InputType, Field, Int } from "@nestjs/graphql";
import { IsEnum, IsInt, IsOptional, IsString } from "class-validator";
import { EnumDecisionType } from "../models/enum-decision-type";
import { EnumDemandeCategorieDemandeur } from "../../demande/base/EnumDemandeCategorieDemandeur";

@InputType()
export class CreateDecisionInput {
  @Field(() => Int)
  @IsInt()
  demandeId!: number;

  @Field(() => EnumDecisionType)
  type!: EnumDecisionType;

  @Field(() => String, { nullable: true })
  @IsString()
  @IsOptional()
  motivation?: string;

  @Field(() => String, { nullable: true })
  @IsString()
  @IsOptional()
  acteurId?: string;

  // Categorie retenue par le comite lors d'une approbation (proposee par
  // defaut cote front selon le reste a vivre, modifiable). Ignoree pour
  // un refus (toujours "Aucune") et un ajournement.
  @Field(() => EnumDemandeCategorieDemandeur, { nullable: true })
  @IsEnum(EnumDemandeCategorieDemandeur)
  @IsOptional()
  categorieDemandeur?: EnumDemandeCategorieDemandeur;
}
