import { findUserByUserName } from "./user.service";
import { findCvByUserName } from "./cv.service";
import { findPortfolioByUserName } from "./portfolio.service";

export const findAllDetails= async(userName:string)=>{
    const userDetail = await findUserByUserName(userName);
    const portfolioDetail = await findPortfolioByUserName(userName);
    const cvDetail = await findCvByUserName(userName);
    return {userDetail, portfolioDetail, cvDetail}
}