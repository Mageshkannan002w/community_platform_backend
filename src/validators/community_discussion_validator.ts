import {z} from 'zod';

export const getCommunityDiscussionsParams=z.object({
    community_id:z.uuid("Invalid CommunityId")
})