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



const { height, width } = Dimensions.get('window');


function liveSphereScreen({navigation}){

    const window = useWindowDimensions();

    const {theme} = React.useContext(ThemeContext);
    const {statusBarColor} = React.useContext(ThemeContext);
    const {exitSelectionColor} = React.useContext(ThemeContext);
    const {liveSphereBackButton} = React.useContext(ThemeContext);
    const {earnedSphereIcon} = React.useContext(ThemeContext);
    const {voteSphereIcon} = React.useContext(ThemeContext);
    const {ideaSphereIcon} = React.useContext(ThemeContext);
    const {modalSaveButtonColor} = React.useContext(ThemeContext);
    const {percentageUpIndicator} = React.useContext(ThemeContext);
    const {savedSphereIcon} = React.useContext(ThemeContext);
    const {earnOrFreeIconColor } = React.useContext(ThemeContext);
    const [earnedSelected, setEarnedSelected] = useState(false)
    const [ideaSphereSelected, setIdeaSphereSelected] = useState(true)
    const [voteSphereSelected, setVoteSphereSelected] = useState(false)
    const [savedSphereSelected, setSavedSphereSelected] = useState(false)

    

    const [earnedSphereIconView,setEarnedSphereIconView] = useState(earnedSphereIcon)
    const [voteSphereIconView,setVoteSphereIconView] = useState(voteSphereIcon)
    const [ideaSphereIconView, setIdeaSphereIconView] = useState(ideaSphereIcon)
    const [savedSphereIconView, setSavedSphereIconView] = useState(savedSphereIcon)



    const [earnedIconSelected, setEarnedIconSelected] = useState(false)
    const [voteSphereIconSelected, setVoteSphereIconSelected] = useState(false)
    const [ideaSphereIconSelected, setIdeaSphereIconSelected] = useState(true)
    const [savedSphereIconSelected, setSavedSphereIconSelected] = useState(true)

    const [ideaViewModal, setIdeaViewModal] = useState(false)

    
   

    useEffect(()=>{
        if (earnedIconSelected == true){
            setEarnedSphereIconView('#FFFFFF')
            setVoteSphereIconView(voteSphereIcon)
            setSavedSphereIconView(savedSphereIcon)
            setIdeaSphereIconView(ideaSphereIcon)
            setVoteSphereIconSelected(false)
            setIdeaSphereIconSelected(false)
            setSavedSphereIconSelected(false)
            setVoteSphereSelected(false)
            setSavedSphereSelected(false)
            setIdeaSphereSelected(false)
            setEarnedSelected(true)

        }

        if (voteSphereIconSelected == true){
            setVoteSphereIconView('#FFFFFF')
            setIdeaSphereIconView(ideaSphereIcon)
            setSavedSphereIconView(savedSphereIcon)
            setEarnedSphereIconView(earnedSphereIcon)
            setEarnedIconSelected(false)
            setIdeaSphereIconSelected(false)
            setSavedSphereIconSelected(false)
            setVoteSphereSelected(true)
            setSavedSphereSelected(false)
            setIdeaSphereSelected(false)
            setEarnedSelected(false)

        }

        if (ideaSphereIconSelected == true){
            setIdeaSphereIconView('#FFFFFF')
            setSavedSphereIconView(savedSphereIcon)
            setVoteSphereIconView(voteSphereIcon)
            setEarnedSphereIconView(earnedSphereIcon)
            setEarnedIconSelected(false)
            setVoteSphereIconSelected(false)
            setSavedSphereIconSelected(false)
            setVoteSphereSelected(false)
            setSavedSphereSelected(false)
            setIdeaSphereSelected(true)
            setEarnedSelected(false)

        }

        if (savedSphereIconSelected === true){
            setSavedSphereIconView('#FFFFFF')
            setVoteSphereIconView(voteSphereIcon)
            setEarnedSphereIconView(earnedSphereIcon)
            setIdeaSphereIconView(ideaSphereIcon)
            setEarnedIconSelected(false)
            setVoteSphereIconSelected(false)
            setIdeaSphereIconSelected(false)
            setVoteSphereSelected(false)
            setSavedSphereSelected(true)
            setIdeaSphereSelected(false)
            setEarnedSelected(false)

        }
    })

    const EarnIdeaComp = ()=> {
        return (
            <TouchableOpacity style = {[styles[`ideaSphereValueContainer${theme}`]]} onPress = {()=> setIdeaViewModal(true)}>
                <View style = {styles.sphereLogoIcon}>
                    <Svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={43.09}
                        height={43.09}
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

                </View>
                <Text style = {styles.ideaCurrentValueText}>
                    $ 0.50
                </Text>
                <View style = {[styles[`timeCounterContainer${theme}`]]}>
                    <Text style = {styles.countdownTimerText}>- 3:00</Text>
                </View>
                <View style = {[styles[`percentageIndicatorContainer${theme}`]]}>
                    <Svg
                        style = {{left:10, top:6}}
                        xmlns="http://www.w3.org/2000/svg"
                        width={10}
                        height={7}
                        viewBox="0 0 10 7"
                        
                        >
                        <G data-name="Polygon 1" fill={percentageUpIndicator}>
                            <Path d="M9.028 6.5H.972L5 .86 9.028 6.5z" />
                            <Path d="M5 1.72L1.943 6h6.114L5 1.72M5 0l5 7H0l5-7z" />
                        </G>
                    </Svg>
                    <Text style = {[styles[`percentageText${theme}`]]}>
                        100%
                    </Text>

                    <Text style = {[styles[`actualPriceIncreaseDecreaseText${theme}`]]}>
                        + $0.23
                    </Text>
                    
                    

                </View>
                
                <View style = {styles.earnOrFreeIconSVG}>
                    <Svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={21}
                        height={21}
                        viewBox="0 0 21 21"
                        >
                        <G data-name="Group 2154" transform="translate(-163.574 -155.543)">
                            <Rect
                            data-name="Rectangle 685"
                            width={21}
                            height={21}
                            rx={10.5}
                            transform="translate(163.574 155.543)"
                            fill={earnOrFreeIconColor}
                            />
                        </G>
                    </Svg>
                    <Text style = {styles.earnOrFreeText}>E</Text>
                </View>
            </TouchableOpacity>
        )
        
    }

    const VoteIdeaComp = ()=> {
        return (
            <TouchableOpacity style = {[styles[`ideaSphereValueContainer${theme}`]]}>
                <View style = {styles.sphereLogoIcon}>
                    <Svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={43.09}
                        height={43.09}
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

                </View>
                <Text style = {styles.ideaCurrentValueTextVote}>
                    $ 0.50
                </Text>
                <View style = {[styles[`timeCounterContainer${theme}`]]}>
                    <Text style = {styles.countdownTimerText}>- 3:00</Text>
                </View>
                <View style = {[styles[`percentageIndicatorContainer${theme}`]]}>
                    <Svg
                        style = {{left:10, top:6}}
                        xmlns="http://www.w3.org/2000/svg"
                        width={10}
                        height={7}
                        viewBox="0 0 10 7"
                        
                        >
                        <G data-name="Polygon 1" fill={percentageUpIndicator}>
                            <Path d="M9.028 6.5H.972L5 .86 9.028 6.5z" />
                            <Path d="M5 1.72L1.943 6h6.114L5 1.72M5 0l5 7H0l5-7z" />
                        </G>
                    </Svg>
                    <Text style = {[styles[`percentageText${theme}`]]}>
                        100%
                    </Text>

                    <Text style = {[styles[`actualPriceIncreaseDecreaseText${theme}`]]}>
                        + $0.23
                    </Text>
                    
                    

                </View>
                
                
            </TouchableOpacity>
        )
        
    }

    const EarnedMoneyComp = ()=> {
        return (
            <TouchableOpacity style = {[styles[`ideaSphereValueContainer${theme}`]]}>
                <View style = {styles.sphereLogoIcon}>
                    <Svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={43.09}
                        height={43.09}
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

                </View>
                <Text style = {styles.ideaCurrentValueTextEarned}>
                    $ 0.50
                </Text>
                <View style = {[styles[`earnedTypeIndicatorText${theme}`]]}>
                    <Text style = {styles.earnedTypeText}>idea</Text>
                </View>
                <View style = {[styles[`earnedValueContainer${theme}`]]}>
                    
                    <Text style = {[styles[`earnedValueText${theme}`]]}>
                        + $0.23
                    </Text>
                    
                    

                </View>
                <View style = {styles.earnedEarnOrFreeIconSVG}>
                    <Svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={21}
                        height={21}
                        viewBox="0 0 21 21"
                        >
                        <G data-name="Group 2154" transform="translate(-163.574 -155.543)">
                            <Rect
                            data-name="Rectangle 685"
                            width={21}
                            height={21}
                            rx={10.5}
                            transform="translate(163.574 155.543)"
                            fill={earnOrFreeIconColor}
                            />
                        </G>
                    </Svg>
                    <Text style = {styles.earnOrFreeText}>E</Text>
                </View>
                
                
            </TouchableOpacity>
        )
        
    }

    




    return(
        <SafeAreaView style = {[styles[`screenContainer${theme}`]]}>
            <StatusBar style = 'light'/>
            <View style = {styles.firstContainer}>
                <TouchableOpacity onPress = {()=> navigation.navigate('newUserScreen2', {screen: 'newUserScreen2'})} style = {styles.backButtonContainer}>
                    <Svg
                        style = {{bottom: 20.15, right:20} }
                        xmlns="http://www.w3.org/2000/svg"
                        width={105.676}
                        height={94}
                        viewBox="0 0 105.676 94"
                    
                        >
                        <Defs></Defs>
                        <G data-name="Group 1739">
                            <G filter="url(#prefix__a)" data-name="Group 681">
                            <Path
                                data-name="Path 933"
                                d="M37 20h11.676a17 17 0 010 34H37a17 17 0 010-34z"
                                fill={liveSphereBackButton}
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
                <TouchableOpacity  onPress = {()=> setEarnedIconSelected(true)} style = {styles.finishedSpheres}>
                    <Svg
                        style = {{top:5}}
                        xmlns="http://www.w3.org/2000/svg"
                        width={13.487}
                        height={23.847}
                        viewBox="0 0 13.487 23.847"
                        >
                        <Path
                            data-name="Path 1009"
                            d="M7.26 10.466c-3.007-.782-3.974-1.59-3.974-2.848 0-1.444 1.338-2.451 3.577-2.451 2.358 0 3.233 1.126 3.312 2.782h2.928A5.281 5.281 0 008.85 2.9V0H4.88v2.862C2.31 3.418.243 5.088.243 7.645c0 3.06 2.53 4.584 6.227 5.471 3.312.795 3.974 1.961 3.974 3.193 0 .914-.649 2.371-3.577 2.371-2.729 0-3.8-1.219-3.948-2.782H0c.159 2.9 2.332 4.531 4.875 5.074v2.875H8.85V21c2.583-.49 4.637-1.987 4.637-4.7 0-3.767-3.22-5.052-6.227-5.834z"
                            fill={earnedSphereIconView}
                        />
                    </Svg>
                </TouchableOpacity>
                <TouchableOpacity onPress = {()=> setIdeaSphereIconSelected(true)} style = {styles.liveIdeasIconContainer}>
                    <Svg
                        data-name="Group 646"
                        xmlns="http://www.w3.org/2000/svg"
                        width={16.121}
                        height={24.624}
                        viewBox="0 0 16.121 24.624"
                        >
                        <Path
                            data-name="Path 332"
                            d="M13.069 13.773c-1.461 1.461-1.278 4.408-1.278 4.408H4.384s.157-2.948-1.278-4.408a7.539 7.539 0 119.965 0z"
                            fill={ideaSphereIconView}
                        />
                        <G data-name="Group 645" fill={ideaSphereIconView}>
                            <Path
                            data-name="Path 333"
                            d="M12 20.499a.7.7 0 01-.7.7H4.857a.7.7 0 01-.7-.7.7.7 0 01.7-.7h6.417a.724.724 0 01.73.7z"
                            />
                            <Path
                            data-name="Path 334"
                            d="M11.034 23.421a.7.7 0 01-.7.7H5.821a.7.7 0 01-.7-.7.7.7 0 01.7-.7h4.513a.7.7 0 01.7.7z"
                            />
                        </G>
                        <Path
                            data-name="Path 335"
                            d="M13.46 14.034a8.056 8.056 0 10-10.721.078c1.278 1.278 1.148 3.991 1.148 4.017a.623.623 0 00.13.365.515.515 0 00.365.157h7.382a.515.515 0 00.365-.157.488.488 0 00.13-.365c0-.026-.13-2.739 1.148-4.017.027-.026.053-.052.053-.078zm-5.4-3.338c-.052.026.8-3.291.769-3.239C7.681 8.683 5.918.078 5.892 1.017L4.878 17.685c-.026-.965 9.808-13.371 8.582-14.6-1.539-1.356-1.7 6.027-1.7 3.992 0-3.913-7.2 1.431-3.312 1.431 3.913 0-1.431 2.29-1.431 6.176C7.022 16.7 9.599 9.366 8.06 10.7z"
                            fill={ideaSphereIconView}
                        />
                        <Path
                            data-name="Path 337"
                            d="M12.495 20.503a1.2 1.2 0 00-1.2-1.2H4.852a1.2 1.2 0 000 2.4h6.417a1.2 1.2 0 001.226-1.2zm-7.852 0z"
                            fill={ideaSphereIconView}
                        />
                        <Path
                            data-name="Path 338"
                            d="M10.33 22.225H5.817a1.2 1.2 0 000 2.4h4.513a1.2 1.2 0 001.2-1.2 1.214 1.214 0 00-1.2-1.2zm-4.721 1.2z"
                            fill={ideaSphereIconView}
                        />
                    </Svg>
                </TouchableOpacity>
                <TouchableOpacity onPress = {()=> setVoteSphereIconSelected(true)} style = {styles.voteIconContainer}>
                    <Svg
                        data-name="Group 644"
                        xmlns="http://www.w3.org/2000/svg"
                        width={19.444}
                        height={24.624}
                        viewBox="0 0 19.444 24.624"
                        >
                        <Path
                            data-name="Path 331"
                            d="M5.626 24.451c-.092 0 .985-.488.9-.539-.243-.149-.008-6.424.14-6.67.042-.068 9.432-6.753 9.3-6.89s.977-2.153.762-2.18c-.306 0 .457-.266.364 0l-.364 7.774a91.9 91.9 0 01-7.6 6.258c-.259-.065-.539-2.553-.5-2.816.276-1.747 6.056-6.642 5.97-4.315-.076 2.065-.288 4.813-.467 4.315-.284-.932.623-6.932-.491-1.565-.055.262-11.326-1.168-11.6-1.207s9.145-4.077 9.153-4.346L9.129 3.535c.029-.362 1.044-1.947.78-2.156s1.811 2.194 1.491 2.3c-.375.125.031-1.892 0-1.5l1.027 10.754a21.657 21.657 0 01-3.795 3.007 18.153 18.153 0 01-2.7-3.245c1.111-9.25 1.438-7.317 1.5-6.923l.666 7.161c.025.223.738 2.447.534 2.539a13.288 13.288 0 01-3.006-1.2c-3.045-3.424 1.379-.059 2.472 2.118 1.6 3.19-1.666 7.467-1.657 7.481.17.23 8.529.406 8.3.577a69.542 69.542 0 01-9.13.039 34.96 34.96 0 01-2.647-4.635A62.009 62.009 0 01.097 12.34a2.028 2.028 0 011.931-2.646h.017a2.029 2.029 0 011.5.681l2.006 3.068-1.167-9.332a1.884 1.884 0 013.723-.576l.524 6.84-.1-8.494a2.017 2.017 0 114.022.3l-.13 8.167.562-6.87a1.945 1.945 0 011.869-1.441 1.926 1.926 0 011.876 2.361l-1.156 6.428A17.877 17.877 0 0116.73 7.22a1.508 1.508 0 011-.525 1.69 1.69 0 011.242.525 1.729 1.729 0 01.475 1.267 36.91 36.91 0 01-4.7 15.964c-.1.158-8.94 0-9.115 0z"
                            fill={voteSphereIconView}
                        />
                    </Svg>
                </TouchableOpacity>

                <TouchableOpacity onPress = {()=> setSavedSphereIconSelected(true)} style = {styles.saveIconContainer}>
                    <Svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={16.302}
                        height={22.529}
                        viewBox="0 0 16.302 22.529"
                        >
                        <Path
                            data-name="Path 937"
                            d="M13.973 0H2.329A2.428 2.428 0 000 2.5v20.028l8.151-3.755 8.149 3.755V2.5A2.428 2.428 0 0013.973 0z"
                            fill={savedSphereIconView}
                        />
                    </Svg>
                </TouchableOpacity>
            </View>
            <ScrollView style = {styles.secondContainer}>
           
                {ideaSphereSelected ?  (<EarnIdeaComp/>): (<View/>)}
                {voteSphereSelected ?  (<VoteIdeaComp/>): (<View/>)}
                {earnedSelected ?  (<EarnedMoneyComp/>): (<View/>)}

                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={ideaViewModal}
                >

                    <View style = {[styles[`clickedIdeaSphereModalScreen${theme}`]]}>
                        <TouchableOpacity  onPress = {()=> setIdeaViewModal(false)} style = {styles.exitIdeaSelectedView}>
                            <Svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={33}
                                height={33}
                                viewBox="0 0 33 33"
                                >
                                <G data-name="Group 1547">
                                    <Path
                                    data-name="Path 1020"
                                    d="M16.5 0A16.5 16.5 0 110 16.5 16.5 16.5 0 0116.5 0z"
                                    fill={exitSelectionColor}
                                    />
                                    <G data-name="Component 5 \u2013 12">
                                    <Path
                                        data-name="Union 13"
                                        d="M10.131 23.176a1.054 1.054 0 010-1.5l5.217-5.19-5.184-5.16a1.008 1.008 0 010-1.427 1.019 1.019 0 011.437 0l5.183 5.157 5.15-5.127a1.06 1.06 0 011.5 1.5l-5.148 5.124 5.183 5.161a1.007 1.007 0 010 1.429 1.018 1.018 0 01-1.436 0l-5.183-5.161-5.216 5.194a1.065 1.065 0 01-1.5 0z"
                                        fill="#fff"
                                    />
                                    </G>
                                </G>
                            </Svg>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.profileSelectorButton}>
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
                                style={styles.modalContainer}>
                            </Image>
                            
                            
                        </TouchableOpacity>
                        <View style = {[styles[`modalValueContainer${theme}`]]}>
                        
                        </View>
                        <TouchableOpacity style = {[styles[`savButtonModalIcon${theme}`]]}>
                            <Svg
                                style = {{alignSelf: 'center', top: 9}}
                                xmlns="http://www.w3.org/2000/svg"
                                width={11.49}
                                height={15.879}
                                viewBox="0 0 11.49 15.879"
                                
                                >
                                <Path
                                    data-name="Path 1016"
                                    d="M9.849 0H1.641A1.711 1.711 0 000 1.764v14.115l5.745-2.647 5.745 2.647V1.764A1.711 1.711 0 009.849 0z"
                                    fill= {modalSaveButtonColor}
                                />
                            </Svg>

                        </TouchableOpacity>

                        <View style = {[styles[`modalPercentageIncreaseContainer${theme}`]]}>

                        </View>

                        <View style = {[styles[`modalTimerContainer${theme}`]]}>
                        
                        </View>

                        <View style = {[styles[`modalDividerLine${theme}`]]}> 
                        </View>

                        <View style = {styles.modalEarnOrFreeIndicator}>

                            <Svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={21}
                                height={21}
                                viewBox="0 0 21 21"
                                >
                                <G data-name="Group 2154" transform="translate(-163.574 -155.543)">
                                    <Rect
                                    data-name="Rectangle 685"
                                    width={21}
                                    height={21}
                                    rx={10.5}
                                    transform="translate(163.574 155.543)"
                                    fill={earnOrFreeIconColor}
                                    />
                                </G>
                            </Svg>
                            <Text style = {styles.earnOrFreeText}>E</Text>
                        
                        </View>

                        <ScrollView style = {[styles[`modalContentContainer${theme}`]]}>
                        
                        </ScrollView>
                        


                    </View>
                </Modal>




            </ScrollView>
        </SafeAreaView> 
    )
}



const styles = StyleSheet.create({

    screenContainerlight: {
        flex: 1,
        width: width/1,
        height: height/1,
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center',
        backgroundColor: '#00D650'
    },
    screenContainerdark: {
        flex: 1,
        width: width/1,
        height: height/1,
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center',
        backgroundColor: '#000000'
    },

    firstContainer: {
        flex: 1,
        width: 298.53,
        height: 34,
        left: 24,
        top: 63,
        right: 67,
        bottom: 747,
        position: 'absolute',
    },

    backButtonContainer: {
        flex: 1,
        width: 45.68,
        height: 34,
        right: 253,
        position: 'absolute',
    },

    finishedSpheres: {
        flex: 1,
        width: 14,
        height: 34,
        left: 105,
        right: 175,
        position: 'absolute'

    },

    liveIdeasIconContainer: {
        flex: 1,
        width: 16.12,
        height: 24.62,
        top: 5,
        left: 174,
        right: 91,
        position: 'absolute',
    },

    voteIconContainer: {
        flex: 1,
        width: 19.44,
        height: 24.62,
        top: 4,
        left: 247,
        position: 'absolute',
    },

    saveIconContainer: {
        flex: 1,
        width: 19.44,
        height: 24.62,
        top: 5,
        left: 322,
        position: 'absolute',
    },

    secondContainer: {

        flex: 1,
        width: 342,
        height: 734,
        left: 24,
        top: 110,
        position: 'absolute',
    
    },

    ideaSphereValueContainerlight: {
        flex: 1,
        width: 342,
        height: 74,
        top: 24,
        bottom: 636,
        position: 'absolute',
        backgroundColor: '#4DE385',
        borderRadius: 19

    },

    ideaSphereValueContainerdark: {
        flex: 1,
        width: 342,
        height: 74,
        top: 24,
        bottom: 636,
        position: 'absolute',
        backgroundColor: '#1C1C1C',
        borderRadius: 19

    },

    sphereLogoIcon: {
        flex: 1,
        width: 36,
        height: 36,
        left: 21,
        top: 15,
        right: 290,
        bottom: 15,
        position: 'absolute',
        borderRadius: 100,
    
    },

    image1: {
        flex:1,
        top: 4,
        left: 4,
        width: 35,
        height: 35,
        borderRadius: 100,
        position: 'absolute'
    },

    modalContainer: {
        flex:1,
        top: 3,
        left: 3,
        width: 30,
        height: 30,
        borderRadius: 100,
        position: 'absolute'
    },

    ideaCurrentValueText:{
        flex: 1,
        width: 58,
        height: 26,
        left: 115,
        top: 9,
        bottom: 39,
        position: 'absolute',
        fontSize: 20, 
        fontFamily: 'Roboto-Medium',
        fontWeight: '600',
        color: '#FFFFFF'

    },

    ideaCurrentValueTextVote:{
        flex: 1,
        width: 58,
        height: 26,
        left: 86,
        top: 9,
        bottom: 39,
        position: 'absolute',
        fontSize: 20, 
        fontFamily: 'Roboto-Medium',
        fontWeight: '600',
        color: '#FFFFFF'

    },

    ideaCurrentValueTextEarned:{
        flex: 1,
        width: 58,
        height: 26,
        left: 115,
        top: 9,
        bottom: 39,
        position: 'absolute',
        fontSize: 20, 
        fontFamily: 'Roboto-Medium',
        fontWeight: '600',
        color: '#FFFFFF'

    },


    timeCounterContainerlight: {
        flex: 1,
        width: 73,
        height: 28,
        left: 236,
        top: 8,
        bottom: 22,
        position: 'absolute',
        backgroundColor: '#92E9B3',
        borderRadius: 100

    },

    timeCounterContainerdark: {
        flex: 1,
        width: 73,
        height: 28,
        left: 236,
        top: 8,
        bottom: 22,
        position: 'absolute',
        backgroundColor: '#2C2C2C',
        borderRadius: 100

    },

    earnedTypeIndicatorTextlight: {
        flex: 1,
        width: 73,
        height: 28,
        left: 245,
        top: 23,
        bottom: 7,
        position: 'absolute',
        backgroundColor: '#92E9B3',
        borderRadius: 100

    },

    earnedTypeIndicatorTextdark: {
        flex: 1,
        width: 73,
        height: 28,
        left: 245,
        top: 23,
        bottom: 7,
        position: 'absolute',
        backgroundColor: '#2C2C2C',
        borderRadius: 100

    },

    percentageIndicatorContainerlight: {
        flex: 1,
        width: 222,
        height: 20,
        left: 86,
        top: 43,
        bottom: 11,
        position: 'absolute',
        borderRadius: 100,
        backgroundColor: '#00FF5F'

    },

    percentageIndicatorContainerdark: {
        flex: 1,
        width: 222,
        height: 20,
        left:86,
        top: 43,
        bottom: 11,
        position: 'absolute',
        borderRadius: 100,
        backgroundColor: '#2C2C2C'

    },

    earnedValueContainerlight: {
        flex: 1,
        width: 65,
        height: 20,
        left: 86,
        top: 43,
        bottom: 11,
        position: 'absolute',
        borderRadius: 100,
        backgroundColor: '#00FF5F'

    },

    earnedValueContainerdark: {
        flex: 1,
        width: 65,
        height: 20,
        left: 86,
        top: 43,
        bottom: 11,
        position: 'absolute',
        borderRadius: 100,
        backgroundColor: '#2C2C2C'

    },

    percentageTextlight: {

        fontSize: 12, 
        left: 27,
        bottom: 5,
        fontWeight: '700',
        fontFamily: 'Roboto-Medium', 
        color: '#FFFFFF' 

    },

    percentageTextdark: {

        fontSize: 12, 
        left: 27,
        bottom: 5,
        fontWeight: '700',
        fontFamily: 'Roboto-Medium', 
        color: '#00FF5F' 

    },

    actualPriceIncreaseDecreaseTextlight: {

        fontSize: 12, 
        left: 165,
        bottom: 19,
        fontWeight: '700',
        fontFamily: 'Roboto-Medium', 
        color: '#FFFFFF' 

    },

    actualPriceIncreaseDecreaseTextdark: {

        fontSize: 12, 
        left:165,
        bottom: 19,
        fontWeight: '700',
        fontFamily: 'Roboto-Medium', 
        color: '#00FF5F' 

    },

    earnedValueTextlight: {

        fontSize: 12, 
        left: 9,
        top: 2,
        bottom: 0,
        fontWeight: '700',
        fontFamily: 'Roboto-Medium', 
        color: '#FFFFFF' 

    },

    earnedValueTextdark: {

        fontSize: 12, 
        top: 2,
        left:9,
        bottom: 0,
        fontWeight: '700',
        fontFamily: 'Roboto-Medium', 
        color: '#00FF5F' 

    },

    countdownTimerText: {
        fontSize:15, 
        top: 5, 
        left:12,
        fontFamily: 'Roboto-Medium', 
        color: '#FFFFFF',
        fontWeight: '700'
    },

    earnedTypeText: {
        fontSize:15,
        top: 5,
        alignSelf: 'center',
        fontFamily: 'Roboto-Medium', 
        color: '#FFFFFF',
        fontWeight: '600'
    },

    lookAtSVG: {
        flex: 1,
        width: 7.55,
        height: 13.49,
        top: 30,
        left: 313,
        right: 20,
        position: 'absolute',
    },

    earnOrFreeIconSVG: {
        flex: 1,
        width: 21,
        height: 21,
        top: 11,
        right: 235,
        bottom: 41,
        position: 'absolute',
    },

    earnedEarnOrFreeIconSVG: {
        flex: 1,
        width: 21,
        top: 11,
        height: 21,
        right: 235,
        bottom: 41,
        position: 'absolute',
    },

    earnOrFreeText: {
        fontSize:14, 
        fontFamily: 'Roboto-Medium', 
        color:"#FFFFFF",alignSelf: 'center' , 
        bottom: 19, 
        fontWeight: '600' 
    },

    clickedIdeaSphereModalScreenlight: {

        flex: 1,
        width: 361,
        height: 682,
        left: 14,
        top: 125,
        bottom: 37,
        position: 'absolute',
        borderRadius: 22,
        backgroundColor: '#66E796'
    },

    clickedIdeaSphereModalScreendark: {

        flex: 1,
        width: 361,
        height: 682,
        left: 14,
        top: 125,
        bottom: 37,
        borderRadius: 22,
        position: 'absolute',
        backgroundColor: '#1C1C1C'
    },


    exitIdeaSelectedView: {
        flex: 1,
        width: 33,
        height: 33,
        left: 164,
        top: 624,
        bottom: 25,
        position: 'absolute',
    },


   

    profileSelectorButton: {
        flex: 1,
        width: 42.83,
        height: 42.83,
        left: 22,
        top: 23,
        right: 296,
        bottom: 615,
        position: 'absolute',
    },

    modalValueContainerlight :{ 
        flex: 1,
        width: 185,
        height: 33,
        left: 93,
        top: 23,
        right: 83,
        bottom: 626,
        borderRadius: 100,
        backgroundColor: '#02C410',
        position: 'absolute',

    }, 
    modalValueContainerdark :{ 
        flex: 1,
        width: 185,
        height: 33,
        left: 93,
        top: 23,
        right: 83,
        bottom: 626,
        borderRadius: 100,
        backgroundColor: '#2C2C2C',
        position: 'absolute',

    },

    savButtonModalIconlight: {
        flex: 1,
        width: 33,
        height: 33,
        left: 305,
        top: 23,
        right: 23,
        bottom: 626,
        position: 'absolute',
        borderRadius: 100,
        backgroundColor: '#02C410'
    },

     savButtonModalIcondark: {
        flex: 1,
        width: 33,
        height: 33,
        left: 305,
        top: 23,
        right: 23,
        bottom: 626,
        position: 'absolute',
        borderRadius: 100,
        backgroundColor: '#2C2C2C'
    },


    modalPercentageIncreaseContainerlight: {
        flex: 1,
        width: 59,
        height: 20,
        left: 148,
        top: 85,
        right: 154,
        bottom: 577,
        borderRadius: 100,
        backgroundColor: '#02C410',
        position: 'absolute',
    },

    modalPercentageIncreaseContainerdark: {
        flex: 1,
        width: 59,
        height: 20,
        left: 148,
        top: 85,
        right: 154,
        bottom: 577,
        backgroundColor: '#2C2C2C',
        borderRadius: 100,
        position: 'absolute',
    },

    modalTimerContainerlight: {
        flex: 1,
        width: 92,
        height: 28,
        left: 29,
        top: 627,
        right: 240,
        bottom: 27,
        borderRadius: 100,
        backgroundColor: '#02C410',
        position: 'absolute',
    },

    modalTimerContainerdark: {
        flex: 1,
        width: 92,
        height: 28,
        left: 29,
        top: 627,
        right: 240,
        bottom: 27,
        borderRadius: 100,
        backgroundColor: '#2C2C2C',
        position: 'absolute',
    },

    modalDividerLinelight: {
        flex: 1,
        width: 316.16,
        height: 3,
        left: 23,
        top: 132,
        bottom: 546,
        borderRadius: 100,
        position: 'absolute',
        backgroundColor: '#00D650'
    },

    modalDividerLinedark: {
        flex: 1,
        width: 316.16,
        height: 3,
        left: 23,
        top: 132,
        bottom: 546,
        borderRadius: 100,
        position: 'absolute',
        backgroundColor: '#000000'

    },

    modalContentContainerlight: {

        flex: 1,
        width: 316,
        height: 449,
        left: 23,
        top: 159,
        bottom: 74,
        position: 'absolute',
        backgroundColor: '#66E796'

    },

    modalContentContainerdark: {

        flex: 1,
        width: 316,
        height: 449,
        left: 23,
        top: 159,
        bottom: 74,
        position: 'absolute',
        backgroundColor: '#1C1C1C'

    },

    modalEarnOrFreeIndicator: {
        flex: 1,
        width: 21,
        height: 21,
        left: 228,
        top: 84,
        right: 112,
        bottom: 577,
    }











})

export default liveSphereScreen