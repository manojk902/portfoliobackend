import PortfolioModel,{IPortfolio} from "../model/portfolio.model";

export const createPortfolio = async (portfolioData:Partial<IPortfolio>)=>{
    const portfolio =new PortfolioModel(portfolioData)
    return await portfolio.save();
}

export const findPortfolioByUserId = async (userId:number)=>{
    return await PortfolioModel.findOne({userId})
}

export const updatePortfolioByUserId = async (userId:number, updateData:Partial<any> )=>{
    return await PortfolioModel.findOneAndUpdate({userId}, updateData,{
        new : true,
        runValidators : true
    })
}