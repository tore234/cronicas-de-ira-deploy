gdjs.MenuInicioCode = {};
gdjs.MenuInicioCode.localVariables = [];
gdjs.MenuInicioCode.idToCallbackMap = new Map();
gdjs.MenuInicioCode.GDFondoMenuObjects1= [];
gdjs.MenuInicioCode.GDFondoMenuObjects2= [];
gdjs.MenuInicioCode.GDTituloObjects1= [];
gdjs.MenuInicioCode.GDTituloObjects2= [];
gdjs.MenuInicioCode.GDTitulo_9595jugarObjects1= [];
gdjs.MenuInicioCode.GDTitulo_9595jugarObjects2= [];
gdjs.MenuInicioCode.GDNewSpriteObjects1= [];
gdjs.MenuInicioCode.GDNewSpriteObjects2= [];
gdjs.MenuInicioCode.GDPlayButtonObjects1= [];
gdjs.MenuInicioCode.GDPlayButtonObjects2= [];
gdjs.MenuInicioCode.GDFondo_9595menuObjects1= [];
gdjs.MenuInicioCode.GDFondo_9595menuObjects2= [];
gdjs.MenuInicioCode.GDfIREObjects1= [];
gdjs.MenuInicioCode.GDfIREObjects2= [];
gdjs.MenuInicioCode.GDSali_9595fueraObjects1= [];
gdjs.MenuInicioCode.GDSali_9595fueraObjects2= [];
gdjs.MenuInicioCode.GDDesarrollo_9595byObjects1= [];
gdjs.MenuInicioCode.GDDesarrollo_9595byObjects2= [];
gdjs.MenuInicioCode.GDPlayerObjects1= [];
gdjs.MenuInicioCode.GDPlayerObjects2= [];
gdjs.MenuInicioCode.GDEnemyObjects1= [];
gdjs.MenuInicioCode.GDEnemyObjects2= [];
gdjs.MenuInicioCode.GDCoinObjects1= [];
gdjs.MenuInicioCode.GDCoinObjects2= [];
gdjs.MenuInicioCode.GDBackgroundObjects1= [];
gdjs.MenuInicioCode.GDBackgroundObjects2= [];
gdjs.MenuInicioCode.GDskeleton1Objects1= [];
gdjs.MenuInicioCode.GDskeleton1Objects2= [];
gdjs.MenuInicioCode.GDvampireObjects1= [];
gdjs.MenuInicioCode.GDvampireObjects2= [];
gdjs.MenuInicioCode.GDskeleton2Objects1= [];
gdjs.MenuInicioCode.GDskeleton2Objects2= [];
gdjs.MenuInicioCode.GDSoldierObjects1= [];
gdjs.MenuInicioCode.GDSoldierObjects2= [];
gdjs.MenuInicioCode.GDpoltal_9595n2Objects1= [];
gdjs.MenuInicioCode.GDpoltal_9595n2Objects2= [];
gdjs.MenuInicioCode.GDBoton_9595JugarObjects1= [];
gdjs.MenuInicioCode.GDBoton_9595JugarObjects2= [];
gdjs.MenuInicioCode.GDDiamon2Objects1= [];
gdjs.MenuInicioCode.GDDiamon2Objects2= [];
gdjs.MenuInicioCode.GDDiamon3Objects1= [];
gdjs.MenuInicioCode.GDDiamon3Objects2= [];
gdjs.MenuInicioCode.GDDiamon4Objects1= [];
gdjs.MenuInicioCode.GDDiamon4Objects2= [];
gdjs.MenuInicioCode.GDknight_9595staticObjects1= [];
gdjs.MenuInicioCode.GDknight_9595staticObjects2= [];
gdjs.MenuInicioCode.GDsoldier_9595staticObjects1= [];
gdjs.MenuInicioCode.GDsoldier_9595staticObjects2= [];
gdjs.MenuInicioCode.GDLogo_9595UTOMObjects1= [];
gdjs.MenuInicioCode.GDLogo_9595UTOMObjects2= [];


gdjs.MenuInicioCode.eventsList0 = function(runtimeScene) {

};gdjs.MenuInicioCode.mapOfGDgdjs_9546MenuInicioCode_9546GDBoton_95959595JugarObjects1Objects = Hashtable.newFrom({"Boton_Jugar": gdjs.MenuInicioCode.GDBoton_9595JugarObjects1});
gdjs.MenuInicioCode.mapOfGDgdjs_9546MenuInicioCode_9546GDSali_95959595fueraObjects1Objects = Hashtable.newFrom({"Sali_fuera": gdjs.MenuInicioCode.GDSali_9595fueraObjects1});
gdjs.MenuInicioCode.eventsList1 = function(runtimeScene) {

{


gdjs.MenuInicioCode.eventsList0(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "assets\\Intro_medieval.mp3", 0, true, 40, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Boton_Jugar"), gdjs.MenuInicioCode.GDBoton_9595JugarObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MenuInicioCode.mapOfGDgdjs_9546MenuInicioCode_9546GDBoton_95959595JugarObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Nivel1", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PlayButton"), gdjs.MenuInicioCode.GDPlayButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuInicioCode.GDPlayButtonObjects1.length;i<l;++i) {
    if ( gdjs.MenuInicioCode.GDPlayButtonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MenuInicioCode.GDPlayButtonObjects1[k] = gdjs.MenuInicioCode.GDPlayButtonObjects1[i];
        ++k;
    }
}
gdjs.MenuInicioCode.GDPlayButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Nivel1", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Sali_fuera"), gdjs.MenuInicioCode.GDSali_9595fueraObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MenuInicioCode.mapOfGDgdjs_9546MenuInicioCode_9546GDSali_95959595fueraObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
}

}


};

gdjs.MenuInicioCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.MenuInicioCode.GDFondoMenuObjects1.length = 0;
gdjs.MenuInicioCode.GDFondoMenuObjects2.length = 0;
gdjs.MenuInicioCode.GDTituloObjects1.length = 0;
gdjs.MenuInicioCode.GDTituloObjects2.length = 0;
gdjs.MenuInicioCode.GDTitulo_9595jugarObjects1.length = 0;
gdjs.MenuInicioCode.GDTitulo_9595jugarObjects2.length = 0;
gdjs.MenuInicioCode.GDNewSpriteObjects1.length = 0;
gdjs.MenuInicioCode.GDNewSpriteObjects2.length = 0;
gdjs.MenuInicioCode.GDPlayButtonObjects1.length = 0;
gdjs.MenuInicioCode.GDPlayButtonObjects2.length = 0;
gdjs.MenuInicioCode.GDFondo_9595menuObjects1.length = 0;
gdjs.MenuInicioCode.GDFondo_9595menuObjects2.length = 0;
gdjs.MenuInicioCode.GDfIREObjects1.length = 0;
gdjs.MenuInicioCode.GDfIREObjects2.length = 0;
gdjs.MenuInicioCode.GDSali_9595fueraObjects1.length = 0;
gdjs.MenuInicioCode.GDSali_9595fueraObjects2.length = 0;
gdjs.MenuInicioCode.GDDesarrollo_9595byObjects1.length = 0;
gdjs.MenuInicioCode.GDDesarrollo_9595byObjects2.length = 0;
gdjs.MenuInicioCode.GDPlayerObjects1.length = 0;
gdjs.MenuInicioCode.GDPlayerObjects2.length = 0;
gdjs.MenuInicioCode.GDEnemyObjects1.length = 0;
gdjs.MenuInicioCode.GDEnemyObjects2.length = 0;
gdjs.MenuInicioCode.GDCoinObjects1.length = 0;
gdjs.MenuInicioCode.GDCoinObjects2.length = 0;
gdjs.MenuInicioCode.GDBackgroundObjects1.length = 0;
gdjs.MenuInicioCode.GDBackgroundObjects2.length = 0;
gdjs.MenuInicioCode.GDskeleton1Objects1.length = 0;
gdjs.MenuInicioCode.GDskeleton1Objects2.length = 0;
gdjs.MenuInicioCode.GDvampireObjects1.length = 0;
gdjs.MenuInicioCode.GDvampireObjects2.length = 0;
gdjs.MenuInicioCode.GDskeleton2Objects1.length = 0;
gdjs.MenuInicioCode.GDskeleton2Objects2.length = 0;
gdjs.MenuInicioCode.GDSoldierObjects1.length = 0;
gdjs.MenuInicioCode.GDSoldierObjects2.length = 0;
gdjs.MenuInicioCode.GDpoltal_9595n2Objects1.length = 0;
gdjs.MenuInicioCode.GDpoltal_9595n2Objects2.length = 0;
gdjs.MenuInicioCode.GDBoton_9595JugarObjects1.length = 0;
gdjs.MenuInicioCode.GDBoton_9595JugarObjects2.length = 0;
gdjs.MenuInicioCode.GDDiamon2Objects1.length = 0;
gdjs.MenuInicioCode.GDDiamon2Objects2.length = 0;
gdjs.MenuInicioCode.GDDiamon3Objects1.length = 0;
gdjs.MenuInicioCode.GDDiamon3Objects2.length = 0;
gdjs.MenuInicioCode.GDDiamon4Objects1.length = 0;
gdjs.MenuInicioCode.GDDiamon4Objects2.length = 0;
gdjs.MenuInicioCode.GDknight_9595staticObjects1.length = 0;
gdjs.MenuInicioCode.GDknight_9595staticObjects2.length = 0;
gdjs.MenuInicioCode.GDsoldier_9595staticObjects1.length = 0;
gdjs.MenuInicioCode.GDsoldier_9595staticObjects2.length = 0;
gdjs.MenuInicioCode.GDLogo_9595UTOMObjects1.length = 0;
gdjs.MenuInicioCode.GDLogo_9595UTOMObjects2.length = 0;

gdjs.MenuInicioCode.eventsList1(runtimeScene);
gdjs.MenuInicioCode.GDFondoMenuObjects1.length = 0;
gdjs.MenuInicioCode.GDFondoMenuObjects2.length = 0;
gdjs.MenuInicioCode.GDTituloObjects1.length = 0;
gdjs.MenuInicioCode.GDTituloObjects2.length = 0;
gdjs.MenuInicioCode.GDTitulo_9595jugarObjects1.length = 0;
gdjs.MenuInicioCode.GDTitulo_9595jugarObjects2.length = 0;
gdjs.MenuInicioCode.GDNewSpriteObjects1.length = 0;
gdjs.MenuInicioCode.GDNewSpriteObjects2.length = 0;
gdjs.MenuInicioCode.GDPlayButtonObjects1.length = 0;
gdjs.MenuInicioCode.GDPlayButtonObjects2.length = 0;
gdjs.MenuInicioCode.GDFondo_9595menuObjects1.length = 0;
gdjs.MenuInicioCode.GDFondo_9595menuObjects2.length = 0;
gdjs.MenuInicioCode.GDfIREObjects1.length = 0;
gdjs.MenuInicioCode.GDfIREObjects2.length = 0;
gdjs.MenuInicioCode.GDSali_9595fueraObjects1.length = 0;
gdjs.MenuInicioCode.GDSali_9595fueraObjects2.length = 0;
gdjs.MenuInicioCode.GDDesarrollo_9595byObjects1.length = 0;
gdjs.MenuInicioCode.GDDesarrollo_9595byObjects2.length = 0;
gdjs.MenuInicioCode.GDPlayerObjects1.length = 0;
gdjs.MenuInicioCode.GDPlayerObjects2.length = 0;
gdjs.MenuInicioCode.GDEnemyObjects1.length = 0;
gdjs.MenuInicioCode.GDEnemyObjects2.length = 0;
gdjs.MenuInicioCode.GDCoinObjects1.length = 0;
gdjs.MenuInicioCode.GDCoinObjects2.length = 0;
gdjs.MenuInicioCode.GDBackgroundObjects1.length = 0;
gdjs.MenuInicioCode.GDBackgroundObjects2.length = 0;
gdjs.MenuInicioCode.GDskeleton1Objects1.length = 0;
gdjs.MenuInicioCode.GDskeleton1Objects2.length = 0;
gdjs.MenuInicioCode.GDvampireObjects1.length = 0;
gdjs.MenuInicioCode.GDvampireObjects2.length = 0;
gdjs.MenuInicioCode.GDskeleton2Objects1.length = 0;
gdjs.MenuInicioCode.GDskeleton2Objects2.length = 0;
gdjs.MenuInicioCode.GDSoldierObjects1.length = 0;
gdjs.MenuInicioCode.GDSoldierObjects2.length = 0;
gdjs.MenuInicioCode.GDpoltal_9595n2Objects1.length = 0;
gdjs.MenuInicioCode.GDpoltal_9595n2Objects2.length = 0;
gdjs.MenuInicioCode.GDBoton_9595JugarObjects1.length = 0;
gdjs.MenuInicioCode.GDBoton_9595JugarObjects2.length = 0;
gdjs.MenuInicioCode.GDDiamon2Objects1.length = 0;
gdjs.MenuInicioCode.GDDiamon2Objects2.length = 0;
gdjs.MenuInicioCode.GDDiamon3Objects1.length = 0;
gdjs.MenuInicioCode.GDDiamon3Objects2.length = 0;
gdjs.MenuInicioCode.GDDiamon4Objects1.length = 0;
gdjs.MenuInicioCode.GDDiamon4Objects2.length = 0;
gdjs.MenuInicioCode.GDknight_9595staticObjects1.length = 0;
gdjs.MenuInicioCode.GDknight_9595staticObjects2.length = 0;
gdjs.MenuInicioCode.GDsoldier_9595staticObjects1.length = 0;
gdjs.MenuInicioCode.GDsoldier_9595staticObjects2.length = 0;
gdjs.MenuInicioCode.GDLogo_9595UTOMObjects1.length = 0;
gdjs.MenuInicioCode.GDLogo_9595UTOMObjects2.length = 0;


return;

}

gdjs['MenuInicioCode'] = gdjs.MenuInicioCode;
