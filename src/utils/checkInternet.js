import NetInfo from '@react-native-community/netinfo'

export const hasInternet =async()=>{
    const state= await NetInfo.fetch();
    return state.isConnected && state.isInternetReachable;
}
