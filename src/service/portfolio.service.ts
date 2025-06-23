import PortfolioModel,{IPortfolio} from "../model/portfolio.model";

export const createPortfolio = async (portfolioData:Partial<IPortfolio>)=>{
    const portfolio =new PortfolioModel(portfolioData)
    return await portfolio.save();
}

export const findPortfolioByUserName = async (userName:string)=>{
    return await PortfolioModel.findOne({userName})
}

export const updatePortfolioByUserId = async (userId:number, updateData:Partial<any> )=>{
    return await PortfolioModel.findOneAndUpdate({userId}, updateData,{
        new : true,
        runValidators : true
    })
}