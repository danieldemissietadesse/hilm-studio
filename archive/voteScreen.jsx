// Historical interface source only. Image references removed.
import React, {useState, Component, useEffect, createRef,useRef } from "react";
import {
  StyleSheet,
  View,
  Image,
  ImageBackground,
  TouchableOpacity,
  TextInput,
  Text,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  SafeAreaView,
  Modal,
  Alert,
  ScrollView,
  Pressable,
  Animated,
  PanResponder,
  Share
} from "react-native";






import { BlurView } from 'expo-blur';
import QRCode from 'react-native-qrcode-svg';
import { Auth } from 'aws-amplify';
import { Authenticator, SignIn, SignUp, ConfirmSignUp, Greetings } from 'aws-amplify-react';
import {ThemeContext} from "../util/ThemeManager";
import Icon from "react-native-vector-icons/EvilIcons";
import Svg, { G, Path, Rect, Defs, Pattern, Ellipse, TSpan, Circle } from "react-native-svg";
import * as LocalAuthentication from 'expo-local-authentication';
import styled,{ ThemeProvider } from 'styled-components';
import { withNavigation } from 'react-navigation';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme,Appearance, AppearanceProvider } from 'react-native-appearance';
import { RFPercentage, RFValue } from "react-native-responsive-fontsize";
import { useWindowDimensions, Dimensions } from 'react-native';
import { Card } from 'react-native-elements'
import Swiper from "react-native-deck-swiper";


const { height, width } = Dimensions.get('window');


function voteScreen ({navigation}){

    const window = useWindowDimensions();
    const [index,setIndex]=React.useState(0)
    const onSwiped=()=>{
        setIndex(index+1);
    };

    const {theme} = React.useContext(ThemeContext);
    const {statusBarColor} = React.useContext(ThemeContext);
    const {toggleTheme} = React.useContext(ThemeContext);
    const {filler} = React.useContext(ThemeContext);
    const {strokeFiller} = React.useContext(ThemeContext);
    const {insideLive} = React.useContext(ThemeContext);
    const {info} = React.useContext(ThemeContext);
    const [mode, setMode] = React.useState(false);
    const {sphere} = React.useContext(ThemeContext);
    const {sphereInner} = React.useContext(ThemeContext);
    const {sphereOuter} = React.useContext(ThemeContext);
    const [earnSphere, setEarnSphere] = useState('#00D650');
    const [switchMode, setSwitchMode] = useState('#FFFFFF');
    const [modeContainer, setModeContainer] = useState('#A2A2A2')
    const [earnActivated, setearnActivated] = useState(false)
    const {uploadIcons} = React.useContext(ThemeContext);
    const [recording, setRecording] = React.useState();
    const [userSphereSelectionModal, setUserSphereSelectionModal] = useState(false);
    const {sphereSelection} = React.useContext(ThemeContext);
    const {cardBackground} = React.useContext(ThemeContext);
    
    const {selectSphereIconBorder} = React.useContext(ThemeContext);
    const {selectSphereIconText} = React.useContext(ThemeContext);
    const {sphereSelectionTitleText} = React.useContext(ThemeContext);
    const {sphereLiveNumberText} = React.useContext(ThemeContext);
    const {sphereProfileBorderColor} = React.useContext(ThemeContext);

    const [currentSelectedSphere, setcurrentSelectedSphere] = useState('archive:omitted-image');
    const [humansSphere] = useState('archive:omitted-image');
    const [globalSphere] = useState('archive:omitted-image');
    const [uploadIconView, setUploadIconView] = useState(uploadIcons);
    const [userDone, setUserDone] = useState(true);
    const [sphereText, setSphereText] = useState("#000000");


    const [focused, setFocused] = React.useState(null);
    const [ideaAdd, setIdeaAdd] = React.useState('#818181');
    const [ideaValue, setIdeaValue] = React.useState('Free');
    const [ideaContainerSlider, setIdeaContainerSlider] = useState('#595959')
    const [swipeToAddText, setSwipeToAddText] = useState("#DFDFDF");
    const [ideaValuation, setIdeaValuation] = useState("#DFDFDF");
    const [neutralButtonColor, setNeutralButtonColor] = useState('#FFFFFF')
    
    const Card =({card})=>(
        
        <View style={{
            
            flex: 1,
            width: width/1.095505618,
            height:height/1.38549618,
            left: -2,
            top: 70,
            bottom: height/15.34545455,
            position: 'absolute',
            borderRadius: 17,
            borderWidth: 1,
            borderColor: "rgba(213,213,213,1)",
            backgroundColor: cardBackground
            
            }}>
           
            <View style={styles.topViewContainer}>
                <TouchableOpacity style={styles.profileSelectorButton} onPress = {()=> setSphereSelectionListModal(true)}>
                    <Svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={window.width/10.83333333}
                        height={window.height/23.44444444}
                        viewBox="0 0 36 36"
                    
                        >
                        <G data-name="Ellipse 47" fill="none" stroke="#0050f0" strokeWidth={2}>
                            <Circle cx={18} cy={18} r={18} stroke="none" />
                            <Circle cx={18} cy={18} r={17} />
                        </G>
                    </Svg>
                    <Image
                        source={{uri: 'archive:omitted-image'}}
                        resizeMode="cover"
                        style={styles.image1}>
                    </Image>
                    
                    
                </TouchableOpacity>
                <Text style={{
                    flex: 1,
                    width: window.width/3.277310924,
                    height: window.height/42.2,
                    top: window.height/93.77777778,
                    left: window.width/8.125,
                    right: window.width/2.617449664,
                    position: 'absolute',
                    fontFamily: 'Roboto-Medium',
                    fontWeight: '500', 
                    fontSize: RFValue(15, window.height),
                    color: sphereText
                }} > Global</Text>
            
                <Svg
                    style={styles.liveIndicator}
                    xmlns="http://www.w3.org/2000/svg"
                    width={window.width/48.75}
                    height={window.height/105.5}
                    viewBox="0 0 8 8"
                    
                    >
                    <Circle data-name="Ellipse 51" cx={4} cy={4} r={4} fill="#00d650" />
                </Svg>
                <Text style = {styles.timerText}>3:00 min
                </Text>

                <View style = {{flex: 1, position: 'absolute',width: 16, height: 16, borderRadius: 100, borderColor: "#707070", borderWidth: 1, left: 270, top:9 }}>
                    <Text style = {{alignSelf: 'center', top: 1, color:  "#707070", fontSize: 10}}>2</Text>
                
                </View>

                <TouchableOpacity style = {{flex: 1,left: 300, top:7, position: 'absolute'}}>
                    <Svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={14.778}
                        height={19}
                        viewBox="0 0 14.778 19"
                        >
                        <Path
                            data-name="Path 937"
                            d="M12.667 0H2.111A2.117 2.117 0 000 2.111V19l7.389-3.167L14.778 19V2.111A2.117 2.117 0 0012.667 0z"
                            fill="#bdbdbd"
                        />
                    </Svg>
                </TouchableOpacity>
                

                
                
            </View>
            <ScrollView style={styles.ideaForVotingView} >
            

            </ScrollView>
        </View>
    )
  


    const slider = useRef(new Animated.Value(-1)).current;

    const earnAnimation = () => {
        Animated.timing(slider, {
            toValue: 67,
            duration: 300,
            useNativeDriver: false
        },setEarnSphere('#FFFFFF'), setSwitchMode('#00D650'),setModeContainer('#00D650'),setearnActivated(true)).start();
    };

    const freeAnimation = () => {
        Animated.timing(slider, {
        toValue: -1,
        duration: 300,
        useNativeDriver: false
        },setEarnSphere('#00D650'), setSwitchMode('#FFFFFF'),setModeContainer('rgba(165,161,161,1)'),setearnActivated(false)).start();
    };

    useEffect(()=>{
        if (theme === 'dark'&& earnActivated === false ){
            setModeContainer('#A2A2A2')
            setSwitchMode("#000000")
            
        }
        if (theme === 'light' && earnActivated === false ){
            setModeContainer('#A2A2A2')
            setSwitchMode("#FFFFFF")

        }

        if (theme === 'dark'){
            setNeutralButtonColor('#000000')
            setSphereText('#FFFFFF')
            

        }
        if (theme === 'light'){
            setNeutralButtonColor('#FFFFFF')
            setSphereText('#000000')

        }
    })

    

      

    

    const [sphereSelectionListModal, setSphereSelectionListModal] = useState(false)

   


    return(
        
        <SafeAreaView style = {{
            
            flex: 1,
            width: window.width,
            height: window.height,
            justifyContent: 'center',
            alignItems: 'center',
            alignContent: 'center',
            backgroundColor: '#000000'
            
            }}>
            <Swiper cards={4}
                cardIndex={index}
                renderCard={cards=> <Card cards={cards}/>}
                onSwiper={onSwiped}
                backgroundColor= {cardBackground}
                stackSize={4}
                disableBottomSwipe
                disableTopSwipe
            />
            <StatusBar style = {statusBarColor}/>
            <View style={styles.firstContainer}>
                <TouchableOpacity style = {styles.backButton} onPress = {()=> navigation.navigate('newUserScreen2', {screen: 'newUserScreen2'})}>
                    <Svg
                        style = {styles.backButtonSvg}
                        xmlns="http://www.w3.org/2000/svg"
                        width={window.width/3.690525758}
                        height={window.height/8.978723404}
                        viewBox="0 0 105.676 94"
                        >
                        <Defs></Defs>
                        <G data-name="Group 1739">
                            <G filter="url(#prefix__a)" data-name="Group 681">
                            <Rect
                                data-name="Rectangle 287"
                                width={45.676}
                                height={34}
                                rx={17}
                                transform="translate(20 20)"
                                fill={filler}
                            />
                            </G>
                            <Path
                            data-name="Union 7"
                            d="M40.357 43.478l-5.693-5.653a.915.915 0 01-.255-.818 1.054 1.054 0 01-.016-.154v-.023-.027a1.047 1.047 0 01.538-.893l5.426-5.387a.931.931 0 011.311 0 .915.915 0 01.255.83.917.917 0 01-.255.826l-3.631 3.6h12.2a1.05 1.05 0 010 2.1h-12.55l3.981 3.953a.915.915 0 01.255.825.928.928 0 01-1.566.826z"
                            fill="#fff"
                            stroke="#fff"
                            />
                        </G>
                    </Svg>
                </TouchableOpacity>
                <View style = {styles.switchContainer}>
                    <Animated.View style = {{
                        marginTop:window.height/-844,
                        marginLeft: slider,
                        borderRadius: 100,
                        backgroundColor: switchMode,
                        borderWidth: 1,
                        borderColor: modeContainer,
                        width: window.width/5.416666667,
                        height: window.height/24.82352941,
                    }}>
                    </Animated.View>
                    <TouchableOpacity onPress = {freeAnimation}>
                        <Text style = {{marginTop: window.height/-31.25925926, marginLeft:window.width/20.52631579, fontSize:RFValue(19, window.height), fontFamily:'Roboto-Medium', fontWeight: '500', color: '#A2A2A2', position: 'absolute'}}>Free</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress = {earnAnimation}>
                        <Text style = {{marginTop: window.height /-31.25925926, marginLeft:window.width/4.588235294, fontSize:RFValue(19, window.height), fontFamily:'Roboto-Medium', fontWeight: '500', color:earnSphere, position: 'absolute'}} >Earn</Text>
                    </TouchableOpacity>
                </View>

           
                <TouchableOpacity style={styles.voteAnalytics}>
                    <Svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={window.width/6.19047619}
                        height={window.height/30.14285714}
                        viewBox="0 0 63 28"

                        >
                        <G data-name="Group 2033" transform="translate(-310 -66)">
                            <Rect
                            data-name="Rectangle 661"
                            width={63}
                            height={28}
                            rx={14}
                            transform="translate(310 66)"
                            fill="#00d650"
                            />
                            <Path
                            data-name="Path 957"
                            d="M323.393 75.939a3.849 3.849 0 11-3.849 3.849 3.849 3.849 0 013.849-3.849z"
                            fill="#00ff5f"
                            />
                        </G>
                    </Svg>
                    <Text style = {{fontWeight: '500', fontSize: RFValue(13, window.height), top: window.height/-41.17073171, left: window.width/15.6 , color: '#FFFFFF'}}>100</Text>
                    
                    
                </TouchableOpacity>
            </View>
             
            
            <TouchableOpacity style={{
                flex: 1,
                width: window.width/2.931889941,
                height: window.height/21.1,
                left: window.width/3.023255814,
                top: window.height/1.101827676,
                bottom: window.height/15.34545455,
                position: 'absolute',
                borderRadius: 100,
                borderWidth: 1,
                backgroundColor: neutralButtonColor,
                borderColor: "#D5D5D5",}}>
                <Text style={styles.neutralText} >Neutral</Text>
            </TouchableOpacity>
            <TouchableOpacity style= {styles.downVoteIndicator}>
                <Svg
                    
                    xmlns="http://www.w3.org/2000/svg"
                    width={40}
                    height={40}
                    viewBox="0 0 40 40"
                
                    >
                    <G data-name="Group 1891" transform="translate(0 .115)">
                        <Circle
                        data-name="Ellipse 50"
                        cx={20}
                        cy={20}
                        r={20}
                        transform="translate(0 -.115)"
                        fill="red"
                        />
                        <Path
                        data-name="Union 14"
                        d="M31.399 17.065l-10 10.278a1.6 1.6 0 01-1.149.489 1.584 1.584 0 01-.308-.03 1.592 1.592 0 01-1.46-.461l-10-10.276a1.7 1.7 0 010-2.367 1.6 1.6 0 011.46-.46 1.6 1.6 0 011.46.46l8.54 8.777 8.538-8.773a1.6 1.6 0 011.46-.46 1.6 1.6 0 011.46.46 1.708 1.708 0 010 2.367z"
                        fill="#fff"
                        stroke="#fff"
                        />
                    </G>
                </Svg>
            </TouchableOpacity>
            
           
            

            <TouchableOpacity style={styles.upVoteIndicator}>
                <Svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={40}
                    height={40}
                    viewBox="0 0 40 40"
                    >
                    <G data-name="Group 1890" transform="translate(-.341 .115)">
                        <Circle
                        data-name="Ellipse 49"
                        cx={20}
                        cy={20}
                        r={20}
                        transform="translate(.341 -.115)"
                        fill="#00d650"
                        />
                        <Path
                        data-name="Union 14"
                        d="M8.603 23.952l9.962-10.237a1.6 1.6 0 011.145-.487 1.578 1.578 0 01.307.03 1.588 1.588 0 011.454.459l9.963 10.235a1.7 1.7 0 010 2.358 1.592 1.592 0 01-1.454.458 1.593 1.593 0 01-1.455-.458l-8.506-8.742-8.509 8.742a1.592 1.592 0 01-1.454.458 1.593 1.593 0 01-1.455-.458 1.7 1.7 0 010-2.358z"
                        fill="#fff"
                        stroke="#fff"
                        />
                    </G>
                </Svg>
            </TouchableOpacity>
            
        </SafeAreaView>
            
    );
}


const styles = StyleSheet.create({



    screenContainerlight: {

        flex: 1,
        width: window.width,
        height: window.height,
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center',
        backgroundColor: '#FFFFFF'

    },
    screenContainerdark: {

        flex: 1,
        width: window.width,
        height: window.height,
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center',
        backgroundColor: '#000000'

    },

    image1: {
        flex:1,
        top: 3,
        left: width/125.181818,
        width: width/13,
        height: height/28.13333333,
        borderRadius: 100,
        position: 'absolute'
    },

    firstContainer: {
        flex: 1,
        width: width/1.11747851,
        height: height/24.8235294,
        left: width/19.5,
        top: height/13.3968254,
        bottom: height/1.129885274,
        position: 'absolute',
 
        
    },
    sphereImage: {
        top:height/-25.19402985,
        width: width/11.81818182,
        height: height/25.57575758,
        borderRadius: 100
    },

    
    backButton: {
        flex: 1,
        width: width/8.53765324,
        height: height/24.82352941,
        right: width/1.287128713,
        position: 'absolute'
    },

    backButtonSvg: {
        flex:1, 
        top: height/-42.2, 
        right:width/19.5

    },

    switchContainer: {
        flex: 1,
        width: width/2.84463895,
        height: height/24.82352941,     
        left: width/3.45,
        right: width/7.814814815,
        position: 'absolute',
        
    },

    switcher: {
        flex: 1,
        width: width/5.412907703,
        height: height/24.82352941,
        position: 'absolute',
        
    },

    switcherSVG: {
        top:height/-42.2, 
        right: width/19.5

    },

    earnButton: {
        flex: 1,
        width: width/10,
        height: height/36.69565217,
        top: height/140.6666667,
        left: width/4.642857143,
        right: width/20.52631579,
        position: 'absolute',
        
    },

    earnText: {
        fontFamily: 'Roboto-Medium', 
        top: height/844,
        fontSize: RFValue(19, height), 
        left: width/-97.5,
        fontWeight:'500',
        color: '#00D650',
        
    },

    freeButton: {
        flex: 1,
        width: width/11.47058824,
        height: height/36.69565217,
        top: height/168.8,
        left: width/19.5,
        right: width/4.698795181,
        position: 'absolute',
        
    },

    freeText: {
        fontFamily: 'Roboto-Medium', 
        top: height/422,
        fontSize: RFValue(19, height), 
        color: '#DFDFDF',
        fontWeight: '500' 
    },

    voteAnalytics: {
        flex: 1,
        top: height/890,
        width: width/10.96121417,
        height: height/24.82352941,
        left: width/1.3600639,
        position: 'absolute',
        
    },

    secondContainer: {
        flex: 1,
        width: width/1.095505618,
        height:height/1.38549618,
        left: -2,
        top: 70,
        bottom: height/15.34545455,
        position: 'absolute',
        borderRadius: 17,
        borderWidth: 1,
        borderColor: "rgba(213,213,213,1)",
        backgroundColor:'white'
       

    },

    topViewContainer: {
        flex: 1,
        width: width/1.238095238,
        height: height/23.44444444,
        left: width/18.57142857,
        top: height/56.26666667,
        bottom: height/1.397350993,
        position: 'absolute',

    },

    profileSelectorButton: {
        flex: 1,
        width: width/10.83333333,
        height: height/23.44444444,
        position: 'absolute',
    },

    usernameText: {
        flex: 1,
        width: width/3.277310924,
        height: height/42.2,
        top: height/93.77777778,
        left: width/8.125,
        right: width/2.617449664,
        position: 'absolute',
        fontFamily: 'Roboto-Medium',
        fontWeight: '500', 
        fontSize: RFValue(12, window.height),
        color: '#000000'

    },

    liveIndicator: {

        flex: 1,
        width: width/48.75,
        height: height/105.5,
        top: height/60.28571429,
        left: width/3.608108108,
        right: width/3.196721311,
        position: 'absolute',

    },

    saveButton: {
        flex: 1,
        width: width/14.73366075,
        height: height/36.37931034,
        top: height/140.6666667,
        left: width/1.349480969,
        position: 'absolute',
    },

    downVoteIndicator: {
        flex: 1,
        width: width/9.75,
        height: height/21.1,
        left: width/12.1875,
        top: height/1.101827676,
        right: width/1.226415094,
        bottom: height/15.34545455,
        position: 'absolute',
        
    },

    upVoteIndicator: {
        flex: 1,
        width: width/9.75,
        height: height/21.1,
        left: width/1.226415094,
        top: height/1.101827676,
        right: width/12.1875,
        bottom: height/15.34545455,
        position: 'absolute',
    },

    neutralButton: {
        flex: 1,
        width: width/2.931889941,
        height: height/21.1,
        left: width/3.023255814,
        top: height/1.101827676,
        bottom: height/15.34545455,
        position: 'absolute',
        borderRadius: 100,
        borderWidth: 2,
        backgroundColor: '#FFFFFF',
        borderColor: '#A2A2A2',
    },

    neutralText: {
      
        flex: 1,
        width: width/5.735294118,
        height: height/30.14285714,
        top: height/120.1176471,
        left: width/11.81818182,
        right: width/10.26315789,
        position: 'absolute',
        fontSize: RFValue(21,height),
        fontFamily: 'Roboto-Medium',
        color: '#A2A2A2',
        fontWeight: '400'
        
  
    },

    timerText: {
        flex:1,
        left: width/3.108108108,
        right: width/3.196721311,
        position: 'absolute',
        top: height/88.28571429 ,
        fontFamily: 'Roboto-Medium',
        fontWeight: '500',
        color: '#A5A1A1',
        fontSize: RFValue(15,height)

    },

    ideaForVotingView: {
        flex: 1,
        width: width/1.101694915,
        height: height/1.565862709,
        top: height/13.61290323,
        bottom: height/15.62962963,
        position: 'absolute',
        
                  
    }

})

export default voteScreen