import { PodCastTransferModel } from "../models/podCast-Transfer-Model";
import {repositoryPodcast } from "../repositories/podcasts-repository"
import { StatusCode } from "../utils/status-code";

export const serviceListEpisodes = async ():  Promise<PodCastTransferModel> => {
    let responseFormat: PodCastTransferModel = {
        statusCode: 0,  
        body: [], 
    }

    const data = await repositoryPodcast();

    responseFormat = {
        statusCode:data.length !== 0  ? StatusCode.OK : StatusCode.NO_CONTENT, 
        body: data,
    }

    return responseFormat;      
}