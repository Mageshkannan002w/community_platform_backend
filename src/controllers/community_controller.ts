import { Request, Response } from "express";
import * as communityService from "../services/community_service";
import { asyncHandler, ApiResponse, BadRequestError, NotFoundError, ConflictError } from "../utils";
import { createCommunitySchema, updateCommunitySchema } from "../validators/community_validator";
import { idParamSchema } from "../validators/user_validator";

export const handle_create_community = asyncHandler(async (req: Request, res: Response) => {
  const parsedData = createCommunitySchema.parse(req.body);

  const existingCommunity = await communityService.find_community_by_name(parsedData.name);
  if (existingCommunity) {
    throw new ConflictError("Community Already exists");
  }

  const newCommunity = await communityService.insert_community(parsedData);
  return ApiResponse.success(res, newCommunity, "Community created successfully", 201);
});

export const handle_get_community_by_id = asyncHandler(async (req: Request, res: Response) => {
  const id = (req.params.id || req.query.id) as string;
  if (!id) {
    throw new BadRequestError("Community ID parameter is required");
  }
  idParamSchema.parse({ id });

  const community = await communityService.find_community_by_id(id);
  if (!community) {
    throw new NotFoundError("Community Not Found");
  }

  return ApiResponse.success(res, community);
});

export const handle_get_all_communities = asyncHandler(async (req: Request, res: Response) => {
  const page = req.query.page ? Math.max(1, Number(req.query.page)) : 1;
  const limit = req.query.limit ? Math.max(1, Number(req.query.limit)) : 10;
  const search = req.query.search as string;

  const skip = (page - 1) * limit;
  const whereCondition: any = {};

  if (search) {
    whereCondition.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } },
    ];
  }

  const [communities, total] = await Promise.all([
    communityService.find_all_communities(whereCondition, skip, limit),
    communityService.count_communities(whereCondition),
  ]);

  return ApiResponse.success(res, communities, undefined, 200, {
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  });
});

export const handle_update_community_by_id = asyncHandler(async (req: Request, res: Response) => {
  const id = (req.params.id || req.body?.id) as string;
  if (!id) {
    throw new BadRequestError("Community ID parameter is required");
  }
  idParamSchema.parse({ id });

  const parsedData = updateCommunitySchema.parse(req.body);

  const existingCommunity = await communityService.find_community_by_id(id);
  if (!existingCommunity) {
    throw new NotFoundError("Community Not Found");
  }

  const updatedCommunity = await communityService.update_community(id, parsedData);
  return ApiResponse.success(res, updatedCommunity, "Community updated successfully");
});

export const handle_delete_community_by_id = asyncHandler(async (req: Request, res: Response) => {
  const id = (req.params.id || req.query.id) as string;
  if (!id) {
    throw new BadRequestError("Community ID parameter is required");
  }
  idParamSchema.parse({ id });

  const existingCommunity = await communityService.find_community_by_id(id);
  if (!existingCommunity) {
    throw new NotFoundError("Community Not Found");
  }

  await communityService.delete_community(id);
  return ApiResponse.success(res, null, "Community deleted successfully");
});
