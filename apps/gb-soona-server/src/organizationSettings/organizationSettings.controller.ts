import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import * as nestAccessControl from "nest-access-control";
import * as defaultAuthGuard from "../auth/defaultAuth.guard";
import { OrganizationSettingsService } from "./organizationSettings.service";

@swagger.ApiTags("organization-settings")
@common.Controller("organization-settings")
@common.UseGuards(defaultAuthGuard.DefaultAuthGuard, nestAccessControl.ACGuard)
export class OrganizationSettingsController {
  constructor(private readonly service: OrganizationSettingsService) {}

  @common.Get()
  async get() {
    return this.service.get();
  }

  @common.Put()
  async update(
    @common.Body()
    data: {
      nom?: string;
      adresse?: string;
      rna?: string;
      email?: string;
      telephone?: string;
      exigerVisitesRealiseesComite?: boolean;
      seuilPauvreParJourParPersonne?: number;
      seuilNecessiteuxParJourParPersonne?: number;
    }
  ) {
    const pauvre = data.seuilPauvreParJourParPersonne;
    const necessiteux = data.seuilNecessiteuxParJourParPersonne;
    for (const seuil of [pauvre, necessiteux]) {
      if (seuil !== undefined && (typeof seuil !== "number" || !Number.isFinite(seuil) || seuil < 0)) {
        throw new common.BadRequestException("Les seuils doivent être des montants positifs.");
      }
    }
    if (pauvre !== undefined && necessiteux !== undefined && pauvre > necessiteux) {
      throw new common.BadRequestException(
        "Le seuil « Pauvre » doit être inférieur ou égal au seuil « Nécessiteux »."
      );
    }
    return this.service.update(data);
  }
}
