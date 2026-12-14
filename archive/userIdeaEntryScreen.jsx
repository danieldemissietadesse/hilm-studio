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
  ScrollView,
  Animated,
  PanResponder,
  SafeAreaView,
  Pressable,
  Modal
} from "react-native";

import { Auth } from 'aws-amplify';
import { Authenticator, SignIn, SignUp, ConfirmSignUp, Greetings } from 'aws-amplify-react';
import {ThemeContext} from "../util/ThemeManager";
import Icon from "react-native-vector-icons/EvilIcons";
import Svg, { G, Path, Rect, Defs, Pattern, Ellipse, TSpan, Circle } from "react-native-svg";
import * as LocalAuthentication from 'expo-local-authentication';
import styled,{ ThemeProvider } from 'styled-components';
import { withNavigation } from 'react-navigation';
import { StatusBar } from 'expo-status-bar';
import { Audio,Video, AVPlaybackStatus } from 'expo-av';
import { useColorScheme,Appearance, AppearanceProvider } from 'react-native-appearance';
import * as ImagePicker from 'expo-image-picker';
import { RFPercentage, RFValue } from "react-native-responsive-fontsize";
import { useWindowDimensions, Dimensions } from 'react-native';

const { height, width } = Dimensions.get('window');




function userIdeaEntryScreen ({navigation, children, route}){

    const window = useWindowDimensions();

    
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
    const [earnSphere, setEarnSphere] = useState('#00D650')
    const [switchMode, setSwitchMode] = useState('#FFFFFF')
    const [modeContainer, setModeContainer] = useState('rgba(165,161,161,1)')
    const [earnActivated, setearnActivated] = useState(false)
    const {uploadIcons} = React.useContext(ThemeContext);
    const [recording, setRecording] = React.useState();
    const [userSphereSelectionModal, setUserSphereSelectionModal] = useState(false);
    const {sphereSelection} = React.useContext(ThemeContext);
    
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


    const [focused, setFocused] = React.useState(null);
    const [ideaAdd, setIdeaAdd] = React.useState('#818181');
    const [ideaValue, setIdeaValue] = React.useState('Free');
    const [ideaContainerSlider, setIdeaContainerSlider] = useState('#595959')
    const [swipeToAddText, setSwipeToAddText] = useState("#DFDFDF");
    const [ideaValuation, setIdeaValuation] = useState("#DFDFDF");


    const ideaInput = createRef();


    useEffect(()=>{
        if (earnActivated=== false && theme === 'dark'){
            setModeContainer('#000000')
        }
        if (uploadIconView === null){
            setUserDone(false)
        }
        if (uploadIconView === uploadIcons){
            setUserDone(true)
        }
        if (focused === true){
            ideaInput.current.focus()
        }
        if (userDone === true){
            setFocused(null)
        }
        if (theme === 'dark'&& earnActivated === false ){
            setModeContainer("#818181")
            setSwitchMode("#000000")
        }
        if (theme === 'light' && earnActivated === false ){
            setModeContainer("#818181")
            setSwitchMode("#FFFFFF")

        }
        if (earnActivated === true) {
            setIdeaAdd('#00D650')
            setIdeaValue("$0.35")
        }
        if (earnActivated === false) {
            setIdeaAdd('#818181')
            setIdeaValue("Free")

        }
        if (theme=== 'dark' && earnActivated === false){
            setIdeaAdd('#D5D5D5')
            setIdeaContainerSlider('#595959')
            setSwipeToAddText('#595959')
        }
        if (theme != 'dark'){
            setIdeaContainerSlider('#D5D5D5')
            setSwipeToAddText("#DFDFDF")
        }
        if (theme === 'light'){
            setIdeaValuation('#595959')
        }


    })

    

    const pan = useRef(new Animated.ValueXY()).current;

    const panResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderMove: (e, gestureState)=> {
            const maxDistance = 278.5;
            const MaxDistance = maxDistance;
            const MinDistance = 0;
            const dxCapped = Math.min(Math.max(parseInt(gestureState.dx), MinDistance), MaxDistance);

            const values = {dx: pan.x}
            if(gestureState.dx < MaxDistance && gestureState.dx > MinDistance){
                values.dx = gestureState.dx
              
            }else{
                values.dx = dxCapped

            }
            Animated.event([null, {
                dx: pan.x,
                },
                
                ],{useNativeDriver: false})(e,values)
        },
        onPanResponderRelease: () => {
        Animated.spring(
            pan,
            { toValue: { x: 0, y: 0 },
            useNativeDriver: false } 
        ).start();
        },
    });


    async function startRecording() {
        try {
            console.log('Requesting permissions..');
            await Audio.requestPermissionsAsync();
            await Audio.setAudioModeAsync({
                allowsRecordingIOS: true,
                playsInSilentModeIOS: true,
                }); 
            console.log('Starting recording..');
            const recording = new Audio.Recording();
            await recording.prepareToRecordAsync(Audio.RECORDING_OPTIONS_PRESET_HIGH_QUALITY);
            await recording.startAsync(); 
            setRecording(recording);
            console.log('Recording started');
        } catch (err) {
            console.error('Failed to start recording', err);
        }
    }

    async function stopRecording() {
        console.log('Stopping recording..');
        setRecording(undefined);
        await recording.stopAndUnloadAsync();
        const uri = recording.getURI(); 
        console.log('Recording stopped and stored at', uri);
    }

    let openImagePickerAsync = async () => {
        let permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
        if (permissionResult.granted === false) {
          alert("Permission to access camera roll is required!");
          return;
        }
    
        let pickerResult = await ImagePicker.launchImageLibraryAsync();
        setProfileImage(pickerResult.uri)
        console.log(pickerResult);
      }

      async function setUsernameAttribute() {
        try {
          await Auth.updateUserAttributes(username, password);
          console.log(' Success');
          navigation.navigate('userScreen' ,{ screen: 'userScreen' })
        } catch (error) {
          console.log(' Error signing in...', error);
        }
      }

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

    

    const getKeyboard = ()=>{
        console.log('Keyboard Mounted')
        
    }

    return(
        <SafeAreaView style ={[styles[`screenContainer${theme}`]]} >
            <View style = {styles.valueHolder}>
                <View style = {[styles.valueContainer, styles[`valueContainer${theme}`]]}>
                    <Svg
                        style = {{marginTop:-16, marginLeft:-15}}
                        xmlns="http://www.w3.org/2000/svg"
                        width={123.365}
                        height={65}
                        viewBox="0 0 123.365 65"
                        >
                        <Defs></Defs>
                        <G filter="url(#prefix__a)">
                            <Path
                            data-name="Path 891"
                            d="M30.516 15.5h62.323c4.535 0 15.037 4.8 15.023 17s-10.487 17-15.023 17H30.516c-4.535 0-15.016-5.435-15.016-17s10.481-17 15.016-17z"
                            fill={filler}
                            stroke={strokeFiller}
                            />
                        </G>
                    </Svg> 
                    <Text style ={{fontSize:RFValue(18,window.height), fontFamily: 'Roboto-Medium', color: '#FFFFFF', fontWeight: '500', marginTop:-42, marginLeft:23}}>$ 0.25</Text>    
                    <Svg
                        style = {{marginTop:-21, marginLeft:105}}
                        data-name="Group 1844"
                        xmlns="http://www.w3.org/2000/svg"
                        width={22}
                        height={22}
                        viewBox="0 0 22 22"
                        >
                        <Circle data-name="Ellipse 2" cx={11} cy={11} r={11} fill="#0050f0" />
                        <Circle
                            data-name="Ellipse 3"
                            cx={7}
                            cy={7}
                            r={7}
                            transform="translate(4 4)"
                            fill="#FFFFFF"
                        />
                        <Rect
                            data-name="Rectangle 381"
                            width={6}
                            height={6}
                            rx={2}
                            transform="translate(8 8)"
                            fill="#0050f0"
                        />
                    </Svg>        
                </View>
            </View>
            <View style = {{width: 110, height: 100, marginTop:-53}}>

                <TouchableOpacity onPress = {()=> navigation.navigate('newUserScreen2', {screen: 'newUserScreen2'})}>
                    <Svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={105.676}
                        height={94}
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
            
            </View>
            
            <View >
            {userDone &&(
            
                <TouchableOpacity onPress = {()=> {setUploadIconView(null),ideaInput.current.blur()}}>
                    <Text style = {{fontSize:17, fontFamily: 'Roboto-Medium', color: '#00D650', fontWeight: '500', position:'absolute', marginLeft:320, marginTop:-74}}>Done</Text>
                </TouchableOpacity>
                
                )}
                
            </View>
            
            <ScrollView  style = {{width: 390, height:500, marginTop:105, position:'absolute'}} scrollEnabled= {false}>
                <View style = {{width:298, height:400, marginLeft: 74, marginTop:30}} >
                    <TextInput style = {[styles.ideaEntryText, styles[`ideaEntryText${theme}`]]}

                        autoCorrect = {false}
                        autoFocus = {true}
                        onFocus = {()=> setUploadIconView(uploadIcons)}
                        onBlur = {()=> setUploadIconView(null)}
                        ref = {ideaInput}
                        placeholder = 'Type your great idea here'
                        placeholderTextColor =  "#A2A2A2">
                    </TextInput>
                </View>
            
                <TouchableOpacity style = {{height: 40,width: 40,marginTop: -405, marginLeft:21}} onPress={() => {setUserSphereSelectionModal(true),setUploadIconView(null) }}>
                    <Svg

                        xmlns="http://www.w3.org/2000/svg"
                        width={40}
                        height={40}
                        viewBox="0 0 40 40"
                        >
                        <G data-name="Path 892" fill= {sphereInner}>
                            <Path d="M20 0A20 20 0 110 20 20 20 0 0120 0z" />
                            <Path
                            d="M20 2A17.882 17.882 0 007.272 7.272C3.872 10.672 2 15.192 2 20s1.872 9.328 5.272 12.728C10.672 36.128 15.192 38 20 38s9.328-1.872 12.728-5.272C36.128 29.328 38 24.808 38 20s-1.872-9.328-5.272-12.728C29.328 3.872 24.808 2 20 2m0-2c11.046 0 20 8.954 20 20s-8.954 20-20 20S0 31.046 0 20 8.954 0 20 0z"
                            fill={sphereOuter}
                            />
                        </G>
                    </Svg>
                    <Image
                        source={{uri:currentSelectedSphere}}
                        resizeMode="cover"
                        style={styles.sphereImage}>
                    </Image>
                </TouchableOpacity>    
                            

                <View style = {{marginTop: 345, marginLeft: 28}}>
                    <TouchableOpacity style = {{height: 19, width: 17}} onPress={recording ? stopRecording : startRecording}>
                        <Svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={16.209}
                            height={18.01}
                            fill = {uploadIconView}
                            viewBox="0 0 16.209 18.01"
                            
                            >
                            <Path
                                data-name="Path 901"
                                d="M3.6 14.408h1.8V3.6H3.6zm3.6 3.6H9V0H7.2zM0 10.806h1.8V7.2H0zm10.806 3.6h1.8V3.6h-1.8zm3.6-7.2v3.6h1.8V7.2z"
                            />
                        </Svg>
                    </TouchableOpacity>
                </View>
                <View style = {{marginTop:-14, marginLeft:107}}>
                    <TouchableOpacity style = {{height: 10, width: 19}}>
                        <Svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={18.998}
                            height={9.499}
                            fill = {uploadIconView}
                            viewBox="0 0 18.998 9.499"
                            >
                            <Path
                                data-name="Path 899"
                                d="M14.248 0h-3.8v1.9h3.8a2.85 2.85 0 010 5.7h-3.8v1.9h3.8a4.75 4.75 0 100-9.5zm-5.7 7.6h-3.8a2.85 2.85 0 110-5.7h3.8V0h-3.8a4.75 4.75 0 100 9.5h3.8zM5.7 3.8h7.6v1.9H5.7z"
                            />
                        </Svg>
                    </TouchableOpacity>
                </View>
                <View style = {{marginTop:-14, marginLeft:186}}>
                    <TouchableOpacity style = {{height: 19, width: 19}}>
                        <Svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={18}
                            height={18}
                            viewBox="0 0 16.672 16.672"
                            fill = {uploadIconView}
                            >
                            <Path
                                data-name="Exclusion 1"
                                d="M14.672 16.672H2a2 2 0 01-2-2V2a2 2 0 012-2h12.671a2 2 0 012 2v12.672a2 2 0 01-1.999 2zM10.223 5.859v4.581h1.146V8.913h1.526V7.768h-1.526v-.763h2.29V5.859zm-2.29 0v4.581h1.145V5.859zm-4.2 0a.765.765 0 00-.763.764v3.053a.765.765 0 00.763.764h2.29a.766.766 0 00.764-.764V8.15H5.641v1.145H4.115v-2.29h2.672v-.382a.766.766 0 00-.764-.764z"
                            />
                        </Svg>
                    </TouchableOpacity>
                </View>
                <View style = {{marginTop:-19, marginLeft:265}}>
                    <TouchableOpacity style = {{height: 10, width: 19}}>
                        <Svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={18.998}
                            height={18.998}
                            fill = {uploadIconView}
                            viewBox="0 0 18.998 18.998"
                      
                            >
                            <Path
                                data-name="Path 897"
                                d="M1.9 3.8H0v13.3A1.905 1.905 0 001.9 19h13.3v-1.9H1.9zM17.1 0H5.7a1.905 1.905 0 00-1.9 1.9v11.4a1.905 1.905 0 001.9 1.9h11.4a1.905 1.905 0 001.9-1.9V1.9A1.905 1.905 0 0017.1 0zm0 13.3H5.7V1.9h11.4zM9.5 3.325v8.549L15.2 7.6z"
                            />
                        </Svg>
                    </TouchableOpacity>
                </View>
                <View style = {{marginTop:-10, marginLeft:342}}>
                    <TouchableOpacity style = {{height: 10, width: 19}} onPress= {openImagePickerAsync}>
                        <Svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={18.875}
                            height={18.875}
                            fill = {uploadIconView}
                            viewBox="0 0 18.875 18.875"
                            
                            >
                            <Path
                                data-name="Path 895"
                                d="M16.778 2.1v14.678H2.1V2.1h14.678m0-2.1H2.1A2.1 2.1 0 000 2.1v14.678a2.1 2.1 0 002.1 2.1h14.678a2.1 2.1 0 002.1-2.1V2.1a2.1 2.1 0 00-2.1-2.1zm-5.1 9.291l-3.146 4.058-2.24-2.716-3.146 4.048h12.583z"
                            />
                        </Svg>
                    </TouchableOpacity>
                </View>
                <View>
                    <Modal
                        animationType="slide"
                        transparent={true}
                        visible={userSphereSelectionModal}
                    >
                        <TouchableOpacity style = {{position: 'absolute',height:600, width:390, marginTop:58}} onPress = {()=> {setUserSphereSelectionModal(false),setUploadIconView(uploadIcons)}}></TouchableOpacity>
                        <Svg
                            style = {{
                                alignSelf:'center',
                                marginTop: 632,
                                shadowColor: "#A3A3A3",
                                shadowOffset: {
                                width: 0,
                                height: 2
                                },
                                shadowOpacity: .5,
                                shadowRadius: 4,
                                }}
                            xmlns="http://www.w3.org/2000/svg"
                            width={450}
                            height={242.365}
                            viewBox="0 0 450 242.365"
                            >
                            <Defs></Defs>
                            <G data-name="Group 1990" transform="translate(30 -631.635)">
                                <G
                                transform="translate(-30 631.635)"
                                filter="url(#prefix__a)"
                                data-name="Group 1976"
                                >
                                <Path
                                    data-name="Path 874"
                                    d="M60.988 30h328.938C412.569 30 420 40.256 420 49.881v162.484H30V48.51C30 38.885 38.344 30 60.988 30z"
                                    fill={sphereSelection}
                                />
                                </G>
                                <Rect
                                data-name="Rectangle 646"
                                width={55}
                                height={6}
                                rx={3}
                                transform="translate(168 668)"
                                fill="#969696"
                                opacity={0.2}
                                />
                            </G>
                        </Svg>
                        <View style = {{
                            marginTop: 688,
                            marginLeft: 26,
                            borderRadius: 100,
                            borderWidth: 1,
                            borderColor: selectSphereIconBorder,
                            width: 129,
                            height: 27,
                            position: "absolute"
                            }}>
                            <Text style = {{fontFamily:'Roboto-Medium', fontSize: 15, fontWeight: '500', color: selectSphereIconText, position: 'absolute', alignSelf: 'center', marginTop: 3}}>Select Sphere</Text>
                        </View>
                        <ScrollView horizontal = {true} style = {{width: 1000, height: 121, position: 'absolute', marginTop: 720}} >
                            <View style = {{height: 55,width: 150,marginTop:20 , marginLeft:23, position:'absolute'}}>
                                <TouchableOpacity onPress = {()=> {setcurrentSelectedSphere(globalSphere),setUserSphereSelectionModal(false),setUploadIconView(uploadIcons),setFocused(true)}} >
                                    <Svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width={54.358}
                                        height={54.358}
                                        viewBox="0 0 54.358 54.358"
                                        >
                                        <G data-name="Path 892" fill={sphereInner}>
                                            <Path d="M27.179 0A27.179 27.179 0 110 27.179 27.179 27.179 0 0127.179 0z" />
                                            <Path
                                            d="M27.179 2A25.097 25.097 0 009.375 9.375 25.097 25.097 0 002 27.179a25.097 25.097 0 007.375 17.804 25.097 25.097 0 0017.804 7.375 25.097 25.097 0 0017.804-7.375 25.097 25.097 0 007.375-17.804 25.097 25.097 0 00-7.375-17.804A25.097 25.097 0 0027.179 2m0-2c15.01 0 27.179 12.168 27.179 27.179 0 15.01-12.169 27.179-27.18 27.179C12.169 54.358 0 42.189 0 27.178 0 12.169 12.168 0 27.179 0z"
                                            fill={sphereOuter}
                                            />
                                        </G>
                                    </Svg>
                                    <Image
                                        source={{uri: 'archive:omitted-image'}}
                                        resizeMode="cover"
                                        style={styles.sphereSelector}>
                                    </Image>
                                    <Text style ={{fontFamily: 'Roboto-Medium', fontSize:16, fontWeight: '500', color: sphereSelectionTitleText, marginTop: -46, marginLeft:68}}>Global</Text>
                                    <Text style = {{fontFamily: 'Roboto-Medium', fontSize:13, fontWeight: '500', color: sphereLiveNumberText,width: 100, marginTop: 8, marginLeft: 86}}>50,000,000</Text>
                                    <Svg
                                        style = {{marginTop: -12, marginLeft: 69}}
                                        data-name="Group 1381"
                                        xmlns="http://www.w3.org/2000/svg"
                                        width={10.25}
                                        height={10.25}
                                        viewBox="0 0 10.25 10.25"
                                        >
                                        <Path
                                            data-name="Path 616"
                                            d="M5.125 0A5.125 5.125 0 110 5.125 5.125 5.125 0 015.125 0z"
                                            fill="#00d650"
                                        />
                                    </Svg>
                                </TouchableOpacity>    
                                
                            </View>
                            <View style = {{height: 55,width: 150,marginTop:20 , marginLeft:220, position:'absolute'}}>
                                <TouchableOpacity onPress = {()=> {setcurrentSelectedSphere(humansSphere),setUserSphereSelectionModal(false),setUploadIconView(uploadIcons),setFocused(true)}} >
                                    <Svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width={54.358}
                                        height={54.358}
                                        viewBox="0 0 54.358 54.358"
                                        >
                                        <G data-name="Path 892" fill={sphereInner}>
                                            <Path d="M27.179 0A27.179 27.179 0 110 27.179 27.179 27.179 0 0127.179 0z" />
                                            <Path
                                            d="M27.179 2A25.097 25.097 0 009.375 9.375 25.097 25.097 0 002 27.179a25.097 25.097 0 007.375 17.804 25.097 25.097 0 0017.804 7.375 25.097 25.097 0 0017.804-7.375 25.097 25.097 0 007.375-17.804 25.097 25.097 0 00-7.375-17.804A25.097 25.097 0 0027.179 2m0-2c15.01 0 27.179 12.168 27.179 27.179 0 15.01-12.169 27.179-27.18 27.179C12.169 54.358 0 42.189 0 27.178 0 12.169 12.168 0 27.179 0z"
                                            fill={sphereProfileBorderColor}
                                            />
                                        </G>
                                    </Svg>
                                    <Image
                                        source={{uri: 'archive:omitted-image'}}
                                        resizeMode="cover"
                                        style={styles.sphereSelector}>
                                    </Image>
                                    <Text style ={{fontFamily: 'Roboto-Medium', fontSize:16, fontWeight: '500', color: sphereSelectionTitleText, marginTop: -46, marginLeft:68}}>Humans</Text>
                                    <Text style = {{fontFamily: 'Roboto-Medium', fontSize:13, fontWeight: '500', color: sphereLiveNumberText,width: 100, marginTop: 8, marginLeft: 86}}>13,000,000</Text>
                                    <Svg
                                        style = {{marginTop: -12, marginLeft: 69}}
                                        data-name="Group 1381"
                                        xmlns="http://www.w3.org/2000/svg"
                                        width={10.25}
                                        height={10.25}
                                        viewBox="0 0 10.25 10.25"
                                        >
                                        <Path
                                            data-name="Path 616"
                                            d="M5.125 0A5.125 5.125 0 110 5.125 5.125 5.125 0 015.125 0z"
                                            fill="#00d650"
                                        />
                                    </Svg>
                                </TouchableOpacity>    
                                
                            </View>
                        
                        </ScrollView>
       
                    </Modal>
                </View>
                
            </ScrollView>
            <View style = {{marginTop: 630}}>
                <View style = {styles.freeEarnSwitch}>
                    <Animated.View style = {{
                        marginTop:-1,
                        marginLeft: slider,
                        borderRadius: 100,
                        backgroundColor: switchMode,
                        borderWidth: 1,
                        borderColor: modeContainer,
                        width: 72,
                        height: 34,
                    }}>
                    </Animated.View>
                    <TouchableOpacity onPress = {freeAnimation}>
                        <Text style = {{marginTop: -27, marginLeft:19, fontSize:17, fontFamily:'Roboto-Medium', fontWeight: '500', color: '#A2A2A2', position: 'absolute'}}>Free</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress = {earnAnimation}>
                        <Text style = {{marginTop: -27, marginLeft:85, fontSize:17, fontFamily:'Roboto-Medium', fontWeight: '500', color:earnSphere, position: 'absolute'}} >Earn</Text>
                     </TouchableOpacity>
                </View>
            </View>
            <View style = {{alignSelf: 'center', marginTop:-20}}> 
                <View style = {{
                    borderRadius: 100,
                    borderWidth: 1,
                    borderColor: ideaContainerSlider,
                    width: 344,
                    height: 47}}>
                    <Text style = {{fontFamily:'Roboto-Medium', fontSize: '16', color: swipeToAddText, marginTop: 13, marginLeft: 120, fontWeight: '500',position: 'absolute'}}>Swipe to add idea</Text>
                    <Svg
                        style = {{marginTop: 13, marginLeft: 85 ,position: 'absolute'}}
                        xmlns="http://www.w3.org/2000/svg"
                        width={12.233}
                        height={18.437}
                        viewBox="0 0 12.233 18.437"
                        >
                        <Path
                            data-name="Path 893"
                            d="M3.169 18.142l8.754-8.462a.508.508 0 00.012-.718L3.473.208a.508.508 0 00-.718-.012L.422 2.45a.508.508 0 00-.012.718L4.04 6.922 6 9.135l-5.79 5.944a.523.523 0 00-.011.718l2.255 2.333a.508.508 0 00.718.012z"
                            fill= {swipeToAddText}
                        />
                    </Svg>
                    <TouchableOpacity style = {{width:65, height:47}}>
                        <Animated.View {...panResponder.panHandlers} style = {[pan.getLayout(), 
                        {
                            marginTop:-1,
                            marginLeft: -1,
                            borderRadius: 100,
                            borderWidth: 1,
                            borderColor: ideaAdd,
                            width: 65,
                            height: 47
                        }]}

                            >
                            <Svg
                                style = {{marginTop:13, marginLeft:24}}
                                data-name="Group 646"
                                xmlns="http://www.w3.org/2000/svg"
                                width={14.249}
                                height={21.766}
                                viewBox="0 0 14.249 21.766"
                        
                                >
                                <Path
                                    data-name="Path 332"
                                    d="M11.552 12.174c-1.291 1.291-1.13 3.9-1.13 3.9H3.874s.138-2.605-1.13-3.9a6.664 6.664 0 118.808 0z"
                                    fill={ideaAdd}
                                />
                                <G data-name="Group 645" fill={ideaAdd}>
                                    <Path
                                    data-name="Path 333"
                                    d="M10.606 18.123a.62.62 0 01-.623.623h-5.7a.62.62 0 01-.623-.623.62.62 0 01.623-.623h5.672a.64.64 0 01.646.623z"
                                    />
                                    <Path
                                    data-name="Path 334"
                                    d="M9.753 20.705a.62.62 0 01-.623.623H5.141a.62.62 0 01-.623-.623.62.62 0 01.623-.623H9.13a.62.62 0 01.623.623z"
                                    />
                                </G>
                                <Path
                                    data-name="Path 335"
                                    d="M11.898 12.4a7.12 7.12 0 10-9.477.069c1.13 1.13 1.015 3.528 1.015 3.551a.551.551 0 00.115.323.455.455 0 00.323.138h6.525a.455.455 0 00.323-.138.432.432 0 00.115-.323c0-.023-.115-2.421 1.015-3.551.022-.018.046-.041.046-.069zM7.125 9.45c-.046.023.7-2.909.68-2.863C6.79 7.671 5.232.064 5.205.894l-.9 14.734c-.023-.853 8.67-11.819 7.586-12.9-1.36-1.2-1.5 5.327-1.5 3.529 0-3.459-6.363 1.265-2.927 1.265 3.459 0-1.265 2.024-1.265 5.459.008 1.778 2.289-4.702.926-3.526z"
                                    fill={ideaAdd}
                                />
                                <Path
                                    data-name="Path 337"
                                    d="M11.044 18.123a1.058 1.058 0 00-1.061-1.061h-5.7a1.061 1.061 0 000 2.121h5.672a1.063 1.063 0 001.089-1.06zm-6.94 0z"
                                    fill={ideaAdd}
                                />
                                <Path
                                    data-name="Path 338"
                                    d="M9.131 19.645H5.142a1.061 1.061 0 000 2.121h3.989a1.058 1.058 0 001.061-1.061 1.073 1.073 0 00-1.061-1.06zm-4.173 1.061z"
                                    fill={ideaAdd}
                                />
                            </Svg>
                        </Animated.View>
                    </TouchableOpacity>
                    <View style = {{
                            marginTop:-48,
                            marginLeft: 278,
                            borderRadius: 100,
                            borderWidth: 1,
                            borderColor: ideaAdd,
                            width: 65,
                            height: 47,
                        }}>
                        <Text style ={{marginTop: 13.5, fontSize: 16, fontFamily: 'Roboto-Medium', color: ideaAdd, fontWeight: '500' , alignSelf: 'center'}}>{ideaValue}</Text>
                    </View>
                    
                    
                
                </View>

            
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    screenContainerlight:{
        flex:1, 
        backgroundColor: '#FFFFFF'
    },
    screenContainerdark:{
        flex:1, 
        backgroundColor: '#000000'
    },
    valueHolder: {
        width: 141.32,
        height: 35,
        marginTop: 18.5,
        alignSelf: 'center',
        shadowColor: "rgba(0,0,0,1)",
        shadowOffset: {
            width: 0,
            height: 0
        },
        elevation: 30,
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    centeredView: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 22
        },
    modalView: {
        margin: 20,
        backgroundColor: "white",
        borderRadius: 20,
        padding: 35,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: {
        width: 0,
        height: 2
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5
    },
    button: {
        borderRadius: 20,
        padding: 10,
        elevation: 2
    },
    buttonOpen: {
        backgroundColor: "#F194FF",
    },
    buttonClose: {
        backgroundColor: "#2196F3",
    },
    textStyle: {
        color: "white",
        fontWeight: "bold",
        textAlign: "center"
    },
    modalText: {
        marginBottom: 15,
        textAlign: "center"
    },

    valueContainerlight: {
        borderRadius: 28,
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 0
            },
        elevation: 30,
        shadowOpacity: 0.10,
        shadowRadius: 10,
        borderWidth: 1,
        borderColor: "#ECECEC",
        width: 142,
        height: 35
        

    },
    valueContainerdark: {
        borderRadius: 28,
        shadowColor: "#FFFFFF",
        shadowOffset: {
            width: 0,
            height: 0
            },
        elevation: 30,
        shadowOpacity: 0.10,
        shadowRadius: 10,
        borderWidth: 1,
        borderColor: "#2C2C2C",
        width: 142,
        height: 35
    
    },
    sphereImage: {
        marginTop: -36.5,
        marginLeft: 3.3,
        width: 33,
        height: 33,
        borderRadius: 100
    },
    sphereSelector: {
        marginTop: -49.5,
        marginLeft: 4.5,
        width: 45,
        height: 45,
        borderRadius: 100
    },
    ideaEntryTextlight: {
        marginTop:4,
        fontFamily: 'Roboto-Medium', 
        fontWeight: '500',
        fontSize:17, 
        color:"#000000" , 
    },
    ideaEntryTextdark: {
        marginTop:4,
        fontFamily: 'Roboto-Medium', 
        fontWeight: '500',
        fontSize:17, 
        color:"#FFFFFF" , 
    },
    freeEarnSwitch: {
        marginTop: -70,
        borderRadius: 100,
        borderWidth: 0,
        width: 140,
        height: 34 ,
        alignSelf: 'center'
    },
    

    swipeToAddContainer: {
        borderRadius: 100,
        borderWidth: 1,
        borderColor: "#D5D5D5",
        width: 344,
        height: 47
    },

    swiperContainer: {
        marginTop:-1,
        marginLeft: -1,
        borderRadius: 100,
        borderWidth: 1,
        borderColor: "#818181",
        width: 65,
        height: 47
    }
    

    
})


export default userIdeaEntryScreen;