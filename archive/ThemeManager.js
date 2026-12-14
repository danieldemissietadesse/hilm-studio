import React from 'react';

export const ThemeContext = React.createContext();

export const ThemeProvider = ({children}) => {

    const [theme, setTheme] = React.useState('light');
    const [statusBarColor, setStatusBarColor] = React.useState('dark');
    const [filler, setFiller] = React.useState("#a5a1a1");
    const [strokeFiller, setStrokeFiller] = React.useState("#ECECEC");
    const [insideLive, setInsideLive] = React.useState("#00FF5F");
    const [info, setInfo] = React.useState("#A5A1A1");
    const [sphere, setSphere] = React.useState("#0050F0");
    const [sphereOuter, setSphereOuter] = React.useState('#00D650');
    const [sphereInner, setSphereInner] = React.useState("#FFFFFF");
    const [uploadIcons, setUploadIcons] = React.useState("#000000");
    const [sphereSelection, setSphereSelection] = React.useState("#FFFFFF");
    const [selectSphereIconBorder, setSelectSphereIconBorder] = React.useState("#00D650");
    const [selectSphereIconText, setSelectSphereIconText] = React.useState("#00D650");
    const [sphereSelectionTitleText, setSphereSelectionTitleText] = React.useState("#000000");
    const [sphereLiveNumberText, setSphereLiveNumberText] = React.useState("#7F7F7F");
    const [sphereProfileBorderColor, setSphereProfileBorderColor] = React.useState("#000000");
    const [swapButton, setSwapButton] = React.useState("#f0f0f0");
    const [swapIcon, setSwapIcon] = React.useState("#616161");
    const [liveSphereBackButton, setLiveSphereBackButton] = React.useState('#00ea57')
    const [earnedSphereIcon, setEarnedSphereIcon] = React.useState("#66e796")
    const [ideaSphereIcon, setIdeaSphereIcon] = React.useState("#66e796")
    const [voteSphereIcon, setVoteSphereIcon] = React.useState("#66e796")
    const [percentageUpIndicator, setPercentageUpIndicator] = React.useState("#FFFFFF")
    const [earnOrFreeIconColor, setEarnOrFreeIconColor] = React.useState("#92E9B3")
    const [cardBackground,setCardBackground] = React.useState("#FFFFFF")
    const [savedSphereIcon, setSavedSphereIcon] = React.useState("#66e796")
    const [exitSelectionColor, setExitSelectionColor] = React.useState("#02c410")
    const [modalSaveButtonColor, setModalSaveButtonColor] = React.useState("#66e796")
    



    


    const toggleTheme = ()=> {
        if(theme === 'light'){
            setTheme('dark')
            setStatusBarColor('light')
            setFiller('#2C2C2C')
            setStrokeFiller("#ECECEC")
            setInsideLive('#00FF5F')
            setInfo("#434343")
            setSphere("#FFFFFF")
            setSphereOuter('#00D650')
            setSphereInner("#000000")
            setUploadIcons('#FFFFFF')
            setSphereSelection('#2C2C2C')
            setSelectSphereIconBorder("#FFFFFF")
            setSelectSphereIconText("#FFFFFF")
            setSphereSelectionTitleText("#FFFFFF")
            setSphereLiveNumberText("#959595")
            setSphereProfileBorderColor("#FFFFFF")
            setSwapButton("#2C2C2C")
            setSwapIcon("#FFFFFF")
            setLiveSphereBackButton('#2C2C2C')
            setEarnedSphereIcon('#666666')
            setIdeaSphereIcon('#666666')
            setVoteSphereIcon('#666666')
            setPercentageUpIndicator('#00FF5F')
            setEarnOrFreeIconColor('#2C2C2C')
            setCardBackground("#000000")
            setSavedSphereIcon('#666666')
            setExitSelectionColor('#666666')
            setModalSaveButtonColor('#666666')
            
        
        
        }else{
            
            setSelectSphereIconBorder("#00D650")
            setSelectSphereIconText("#00D650")
            setSphereSelectionTitleText("#000000")
            setSphereLiveNumberText("#7F7F7F")
            setSphereProfileBorderColor("#000000")
            setSphereSelection('#FFFFFF')
            setUploadIcons('#000000')
            setSphereInner("#FFFFFF")
            setSphereOuter('#00D650')
            setSphere("#0050F0")
            setTheme('light')
            setStatusBarColor('dark')
            setFiller("#a5a1a1")
            setStrokeFiller("#ECECEC")
            setInsideLive('#00FF5F')
            setInfo("#A5A1A1")
            setSwapButton("#f0f0f0")
            setSwapIcon("#616161")
            setLiveSphereBackButton('#00ea57')
            setEarnedSphereIcon("#66e796")
            setIdeaSphereIcon("#66e796")
            setVoteSphereIcon("#66e796")
            setSavedSphereIcon("#66e796")
            setPercentageUpIndicator('#FFFFFF')
            setEarnOrFreeIconColor("#92E9B3")
            setCardBackground("#FFFFFF")
            setExitSelectionColor("#02c410")
            setModalSaveButtonColor("#66e796")



           
        }
    }

    return(
        <ThemeContext.Provider value = {{modalSaveButtonColor,exitSelectionColor,savedSphereIcon,cardBackground,earnOrFreeIconColor,percentageUpIndicator,voteSphereIcon,ideaSphereIcon,earnedSphereIcon,liveSphereBackButton,swapButton,swapIcon,sphereProfileBorderColor,sphereLiveNumberText,sphereSelectionTitleText,selectSphereIconText,selectSphereIconBorder,sphereSelection,uploadIcons,sphereOuter,sphereInner,sphere,info,insideLive,strokeFiller,filler,statusBarColor,theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )

}