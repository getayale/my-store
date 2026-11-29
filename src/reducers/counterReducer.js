function counterReducer(state,action){
switch(action.type){
    case "add":

    return state + 1;

    case "sub":

      return state-1;
     case "reset":
        return 0;  
        
        default:
             return state;

}



   
}

export default counterReducer;