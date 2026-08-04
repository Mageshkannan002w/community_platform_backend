import { Request, Response } from "express";
import * as memberService from "../services/communitymember_service";
import { asyncHandler, ApiResponse, BadRequestError, NotFoundError, ConflictError } from "../utils";
import { addCommunityMemberSchema, updateCommunityMemberSchema } from "../validators/communitymember_validator";
import { idParamSchema } from "../validators/user_validator";

export const handle_add_community_member = asyncHandler(async (req: Request, res: Response) => {
  const parsedData = addCommunityMemberSchema.parse(req.body);

  const existingMember = await memberService.find_member_by_community_and_user(
    parsedData.community_id,
    parsedData.user_id
  );
  if (existingMember) {
    throw new ConflictError("User is already a member of this community");
  }

  const newMember = await memberService.insert_member(parsedData);
  return ApiResponse.success(res, newMember, "Member added successfully", 201);
});

export const handle_get_community_member_by_id = asyncHandler(async (req: Request, res: Response) => {
  const id = (req.params.id || req.query.id) as string;
  if (!id) {
    throw new BadRequestError("Member ID parameter is required");
  }
  idParamSchema.parse({ id });

  const member = await memberService.find_member_by_id(id);
  if (!member) {
    throw new NotFoundError("Community Member Not Found");
  }

  return ApiResponse.success(res, member);
});

export const handle_get_community_members = asyncHandler(async (req: Request, res: Response) => {
  const page = req.query.page ? Math.max(1, Number(req.query.page)) : 1;
  const limit = req.query.limit ? Math.max(1, Number(req.query.limit)) : 10;
  const community_id = req.query.community_id as string;
  const user_id = req.query.user_id as string;

  const skip = (page - 1) * limit;
  const whereCondition: any = { isDeleted: false };

  if (community_id) {
    whereCondition.community_id = community_id;
  }
  if (user_id) {
    whereCondition.user_id = user_id;
  }

  const [members, total] = await Promise.all([
    memberService.find_all_members(whereCondition, skip, limit),
    memberService.count_members(whereCondition),
  ]);

  return ApiResponse.success(res, members, undefined, 200, {
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  });
});

export const handle_update_community_member = asyncHandler(async (req: Request, res: Response) => {
  const id = (req.params.id || req.body?.id) as string;
  if (!id) {
    throw new BadRequestError("Member ID parameter is required");
  }
  idParamSchema.parse({ id });

  const parsedData = updateCommunityMemberSchema.parse(req.body);

  const existingMember = await memberService.find_member_by_id(id);
  if (!existingMember) {
    throw new NotFoundError("Community Member Not Found");
  }

  const updatedMember = await memberService.update_member(id, parsedData);
  return ApiResponse.success(res, updatedMember, "Member updated successfully");
});

export const handle_remove_community_member = asyncHandler(async (req: Request, res: Response) => {
  const id = (req.params.id || req.query.id) as string;
  const deleted_by = req.body?.deleted_by || (req.query.deleted_by as string);

  if (!id) {
    throw new BadRequestError("Member ID parameter is required");
  }
  idParamSchema.parse({ id });

  const existingMember = await memberService.find_member_by_id(id);
  if (!existingMember) {
    throw new NotFoundError("Community Member Not Found");
  }

  const deletedMember = await memberService.soft_delete_member(id, deleted_by);
  return ApiResponse.success(res, deletedMember, "Member removed successfully");
});
