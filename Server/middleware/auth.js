

export const auth = async (req, res, next) => {
  try {
   const{userId,has} = await req.auth();
   const hasPremiumPlan = await has({plan:'premium'});
console.log("User ID:", userId);
   const user =await clerkclient.users.getUsers(userId);


   if(!hasPremiumPlan && user.privateMetadata.free_usage){
    req.free_usage = user.privateMetadata.free_usage
   }else {
    await clerkclient.users.updadteUserMetadata(userId,{
      privateMetadata:{
        free_usage:0
      }
    })
    req.free_usage = 0
   }
   req.plan = hasPremiumPlan ?'premium ' : 'free';
   next();
  } catch (error) {
    res.json ({sucess: false , message:error.message})
  }
};
