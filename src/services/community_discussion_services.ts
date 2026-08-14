import {prisma} from '../config/prisma'
import {CommunityDiscusssion} from '../types/community_discussions'
export const getCommunityDiscussionsById=async(community_id:string,limit:number,skip:number)=>{
      return await prisma.discussions.findMany({
         where:{
            community_id
         },
         take:limit,
         skip
      })
}

export const addCommunityDiscussions=async(data:CommunityDiscusssion)=>{
      

}




