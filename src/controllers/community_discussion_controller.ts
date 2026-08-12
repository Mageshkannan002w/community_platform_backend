import {
  ApiResponse,
  asyncHandler,
  BadRequestError,
  getPagination,
} from "../utils";
import { Response, Request } from "express";
import { getCommunityDiscussionsParams } from "../validators/community_discussion_validator";
import * as communityDiscussionService from "../services/community_discussion_services";
export const get_community_discussions_by_id = asyncHandler(
  async (req: Request, res: Response) => {
    const { limit, skip } = getPagination(req);
    const parsedData = getCommunityDiscussionsParams.parse(req);
    const { community_id } = parsedData;
    if (!community_id) throw new BadRequestError("CommunityId required");
    const communityDiscussions =
      await communityDiscussionService.getCommunityDiscussionsById(
        community_id,
        limit,
        skip,
      );
    return ApiResponse.success(
      res,
      communityDiscussions,
      "Community Discussion fetched Successfully",
    );
  },
);
