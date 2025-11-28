import { Text,View,TouchableOpacity,Image,StyleSheet } from "react-native"
import CloseIcon from 'react-native-vector-icons/AntDesign'
import Button from '../components/ui/Button';
import Gallery from 'react-native-vector-icons/FontAwesome';
import Camera from 'react-native-vector-icons/Octicons'
import { Metrix,FONTS,COLORS } from "../constants";
const ImagePickerComponent = ({handleGalleryPress,handlePost,removeImage,showImage,handleCameraPress,selectedImage,loading}) => {
  return (
   <>
    <View style={styles.actionRow}>
                                <TouchableOpacity
                                    style={[styles.mediaButton, { backgroundColor: "#FDB8241A" }]}
                                    onPress={handleGalleryPress}
                                >
                                    <Gallery name="photo" size={18} color={COLORS.secondary} />
                                </TouchableOpacity>
                                
                                <TouchableOpacity style={[styles.mediaButton, { backgroundColor: "#6E5FF41A" }]}
                                onPress={handleCameraPress}
                                >
                                    <Camera name="device-camera" size={18} color={COLORS.primary} />
                                </TouchableOpacity>
                                
                                <View style={loading ?styles.postLoadingButton : styles.postButton}>
                                    
                                    <Button text="Post" 
                                        style={styles.postButtonText}
                                        loading={loading}
                                        disabled={loading}
                                        onPress={handlePost}
                                    />

                                </View>
                            </View>
                            {showImage && selectedImage && (
                                <View style={styles.selectedImageContainer}>
                                    <Image
                                        source={{ uri: selectedImage }}
                                        style={styles.selectedImage}
                                    />
                                    <TouchableOpacity
                                        style={styles.removeImageButton}
                                        onPress={removeImage}
                                    >
                                        <CloseIcon name="close" size={12} color={COLORS.white} />
                                    </TouchableOpacity>
                                </View>
                            )}
</>

  )
}
const styles=StyleSheet.create({

    actionRow: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      marginTop: Metrix.VerticalSize(10),
    },
    
    mediaButton: {
      width: Metrix.HorizontalSize(35),
      height: Metrix.HorizontalSize(35),
      borderRadius: Metrix.Radius,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: Metrix.HorizontalSize(10),
    },
    
    mediaButtonText: {
      fontSize: Metrix.FontSmall,
      fontFamily: FONTS.GilroyBold,
      color: COLORS.white,
      fontWeight: 'bold',
    },
    
    postButton:{
        marginLeft:Metrix.HorizontalSize(120),
        marginTop:Metrix.VerticalSize(20)
    },
    postLoadingButton:{
         marginLeft:Metrix.HorizontalSize(100),
        marginTop:Metrix.VerticalSize(20)
    },
    postButtonText: {
      color: COLORS.white,
      fontFamily: FONTS.GilroyBold,
      fontSize: Metrix.FontSmall,
      paddingHorizontal: Metrix.HorizontalSize(35),
      paddingVertical: Metrix.VerticalSize(12),
    },
     selectedImageContainer: {
            borderRadius: Metrix.Radius,
            paddingTop:'5'
        },
    
        selectedImage: {
            width: '29%',
            height: Metrix.VerticalSize(100),
            borderRadius: Metrix.LightRadius,
            resizeMode: 'cover',
    
        },
    
        removeImageButton: {
            position: 'absolute',
            top: Metrix.VerticalSize(0),
            left : Metrix.HorizontalSize(75),
            backgroundColor: COLORS.red,
            borderRadius: Metrix.LightRadius,
            width: Metrix.HorizontalSize(21),
            height: Metrix.VerticalSize(21),
            justifyContent: 'center',
            alignItems: 'center',
        },
    
})

export default ImagePickerComponent;