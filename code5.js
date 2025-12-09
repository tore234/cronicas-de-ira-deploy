gdjs.PausaCode = {};
gdjs.PausaCode.localVariables = [];
gdjs.PausaCode.idToCallbackMap = new Map();
gdjs.PausaCode.GDNewTiledSpriteObjects1= [];
gdjs.PausaCode.GDNewTiledSpriteObjects2= [];
gdjs.PausaCode.GDPausaObjects1= [];
gdjs.PausaCode.GDPausaObjects2= [];
gdjs.PausaCode.GDBoton_9595pausaObjects1= [];
gdjs.PausaCode.GDBoton_9595pausaObjects2= [];
gdjs.PausaCode.GDBoton_9595continuarObjects1= [];
gdjs.PausaCode.GDBoton_9595continuarObjects2= [];
gdjs.PausaCode.GDBoton_9595menuObjects1= [];
gdjs.PausaCode.GDBoton_9595menuObjects2= [];
gdjs.PausaCode.GDRenudarObjects1= [];
gdjs.PausaCode.GDRenudarObjects2= [];
gdjs.PausaCode.GDSalirObjects1= [];
gdjs.PausaCode.GDSalirObjects2= [];
gdjs.PausaCode.GDPlayerObjects1= [];
gdjs.PausaCode.GDPlayerObjects2= [];
gdjs.PausaCode.GDEnemyObjects1= [];
gdjs.PausaCode.GDEnemyObjects2= [];
gdjs.PausaCode.GDCoinObjects1= [];
gdjs.PausaCode.GDCoinObjects2= [];
gdjs.PausaCode.GDBackgroundObjects1= [];
gdjs.PausaCode.GDBackgroundObjects2= [];
gdjs.PausaCode.GDskeleton1Objects1= [];
gdjs.PausaCode.GDskeleton1Objects2= [];
gdjs.PausaCode.GDvampireObjects1= [];
gdjs.PausaCode.GDvampireObjects2= [];
gdjs.PausaCode.GDskeleton2Objects1= [];
gdjs.PausaCode.GDskeleton2Objects2= [];
gdjs.PausaCode.GDSoldierObjects1= [];
gdjs.PausaCode.GDSoldierObjects2= [];
gdjs.PausaCode.GDpoltal_9595n2Objects1= [];
gdjs.PausaCode.GDpoltal_9595n2Objects2= [];
gdjs.PausaCode.GDBoton_9595JugarObjects1= [];
gdjs.PausaCode.GDBoton_9595JugarObjects2= [];
gdjs.PausaCode.GDDiamon2Objects1= [];
gdjs.PausaCode.GDDiamon2Objects2= [];
gdjs.PausaCode.GDDiamon3Objects1= [];
gdjs.PausaCode.GDDiamon3Objects2= [];
gdjs.PausaCode.GDDiamon4Objects1= [];
gdjs.PausaCode.GDDiamon4Objects2= [];
gdjs.PausaCode.GDknight_9595staticObjects1= [];
gdjs.PausaCode.GDknight_9595staticObjects2= [];
gdjs.PausaCode.GDsoldier_9595staticObjects1= [];
gdjs.PausaCode.GDsoldier_9595staticObjects2= [];
gdjs.PausaCode.GDLogo_9595UTOMObjects1= [];
gdjs.PausaCode.GDLogo_9595UTOMObjects2= [];


gdjs.PausaCode.eventsList0 = function(runtimeScene) {

};gdjs.PausaCode.mapOfGDgdjs_9546PausaCode_9546GDBoton_95959595continuarObjects1Objects = Hashtable.newFrom({"Boton_continuar": gdjs.PausaCode.GDBoton_9595continuarObjects1});
gdjs.PausaCode.mapOfGDgdjs_9546PausaCode_9546GDBoton_95959595continuarObjects1Objects = Hashtable.newFrom({"Boton_continuar": gdjs.PausaCode.GDBoton_9595continuarObjects1});
gdjs.PausaCode.mapOfGDgdjs_9546PausaCode_9546GDBoton_95959595menuObjects1Objects = Hashtable.newFrom({"Boton_menu": gdjs.PausaCode.GDBoton_9595menuObjects1});
gdjs.PausaCode.eventsList1 = function(runtimeScene) {

{


gdjs.PausaCode.eventsList0(runtimeScene);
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

gdjs.copyArray(runtimeScene.getObjects("Boton_continuar"), gdjs.PausaCode.GDBoton_9595continuarObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.PausaCode.mapOfGDgdjs_9546PausaCode_9546GDBoton_95959595continuarObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.popScene(runtimeScene);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Boton_continuar"), gdjs.PausaCode.GDBoton_9595continuarObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.PausaCode.mapOfGDgdjs_9546PausaCode_9546GDBoton_95959595continuarObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.popScene(runtimeScene);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Boton_menu"), gdjs.PausaCode.GDBoton_9595menuObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.PausaCode.mapOfGDgdjs_9546PausaCode_9546GDBoton_95959595menuObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "MenuInicio", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.PausaCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.PausaCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.PausaCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.PausaCode.GDPausaObjects1.length = 0;
gdjs.PausaCode.GDPausaObjects2.length = 0;
gdjs.PausaCode.GDBoton_9595pausaObjects1.length = 0;
gdjs.PausaCode.GDBoton_9595pausaObjects2.length = 0;
gdjs.PausaCode.GDBoton_9595continuarObjects1.length = 0;
gdjs.PausaCode.GDBoton_9595continuarObjects2.length = 0;
gdjs.PausaCode.GDBoton_9595menuObjects1.length = 0;
gdjs.PausaCode.GDBoton_9595menuObjects2.length = 0;
gdjs.PausaCode.GDRenudarObjects1.length = 0;
gdjs.PausaCode.GDRenudarObjects2.length = 0;
gdjs.PausaCode.GDSalirObjects1.length = 0;
gdjs.PausaCode.GDSalirObjects2.length = 0;
gdjs.PausaCode.GDPlayerObjects1.length = 0;
gdjs.PausaCode.GDPlayerObjects2.length = 0;
gdjs.PausaCode.GDEnemyObjects1.length = 0;
gdjs.PausaCode.GDEnemyObjects2.length = 0;
gdjs.PausaCode.GDCoinObjects1.length = 0;
gdjs.PausaCode.GDCoinObjects2.length = 0;
gdjs.PausaCode.GDBackgroundObjects1.length = 0;
gdjs.PausaCode.GDBackgroundObjects2.length = 0;
gdjs.PausaCode.GDskeleton1Objects1.length = 0;
gdjs.PausaCode.GDskeleton1Objects2.length = 0;
gdjs.PausaCode.GDvampireObjects1.length = 0;
gdjs.PausaCode.GDvampireObjects2.length = 0;
gdjs.PausaCode.GDskeleton2Objects1.length = 0;
gdjs.PausaCode.GDskeleton2Objects2.length = 0;
gdjs.PausaCode.GDSoldierObjects1.length = 0;
gdjs.PausaCode.GDSoldierObjects2.length = 0;
gdjs.PausaCode.GDpoltal_9595n2Objects1.length = 0;
gdjs.PausaCode.GDpoltal_9595n2Objects2.length = 0;
gdjs.PausaCode.GDBoton_9595JugarObjects1.length = 0;
gdjs.PausaCode.GDBoton_9595JugarObjects2.length = 0;
gdjs.PausaCode.GDDiamon2Objects1.length = 0;
gdjs.PausaCode.GDDiamon2Objects2.length = 0;
gdjs.PausaCode.GDDiamon3Objects1.length = 0;
gdjs.PausaCode.GDDiamon3Objects2.length = 0;
gdjs.PausaCode.GDDiamon4Objects1.length = 0;
gdjs.PausaCode.GDDiamon4Objects2.length = 0;
gdjs.PausaCode.GDknight_9595staticObjects1.length = 0;
gdjs.PausaCode.GDknight_9595staticObjects2.length = 0;
gdjs.PausaCode.GDsoldier_9595staticObjects1.length = 0;
gdjs.PausaCode.GDsoldier_9595staticObjects2.length = 0;
gdjs.PausaCode.GDLogo_9595UTOMObjects1.length = 0;
gdjs.PausaCode.GDLogo_9595UTOMObjects2.length = 0;

gdjs.PausaCode.eventsList1(runtimeScene);
gdjs.PausaCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.PausaCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.PausaCode.GDPausaObjects1.length = 0;
gdjs.PausaCode.GDPausaObjects2.length = 0;
gdjs.PausaCode.GDBoton_9595pausaObjects1.length = 0;
gdjs.PausaCode.GDBoton_9595pausaObjects2.length = 0;
gdjs.PausaCode.GDBoton_9595continuarObjects1.length = 0;
gdjs.PausaCode.GDBoton_9595continuarObjects2.length = 0;
gdjs.PausaCode.GDBoton_9595menuObjects1.length = 0;
gdjs.PausaCode.GDBoton_9595menuObjects2.length = 0;
gdjs.PausaCode.GDRenudarObjects1.length = 0;
gdjs.PausaCode.GDRenudarObjects2.length = 0;
gdjs.PausaCode.GDSalirObjects1.length = 0;
gdjs.PausaCode.GDSalirObjects2.length = 0;
gdjs.PausaCode.GDPlayerObjects1.length = 0;
gdjs.PausaCode.GDPlayerObjects2.length = 0;
gdjs.PausaCode.GDEnemyObjects1.length = 0;
gdjs.PausaCode.GDEnemyObjects2.length = 0;
gdjs.PausaCode.GDCoinObjects1.length = 0;
gdjs.PausaCode.GDCoinObjects2.length = 0;
gdjs.PausaCode.GDBackgroundObjects1.length = 0;
gdjs.PausaCode.GDBackgroundObjects2.length = 0;
gdjs.PausaCode.GDskeleton1Objects1.length = 0;
gdjs.PausaCode.GDskeleton1Objects2.length = 0;
gdjs.PausaCode.GDvampireObjects1.length = 0;
gdjs.PausaCode.GDvampireObjects2.length = 0;
gdjs.PausaCode.GDskeleton2Objects1.length = 0;
gdjs.PausaCode.GDskeleton2Objects2.length = 0;
gdjs.PausaCode.GDSoldierObjects1.length = 0;
gdjs.PausaCode.GDSoldierObjects2.length = 0;
gdjs.PausaCode.GDpoltal_9595n2Objects1.length = 0;
gdjs.PausaCode.GDpoltal_9595n2Objects2.length = 0;
gdjs.PausaCode.GDBoton_9595JugarObjects1.length = 0;
gdjs.PausaCode.GDBoton_9595JugarObjects2.length = 0;
gdjs.PausaCode.GDDiamon2Objects1.length = 0;
gdjs.PausaCode.GDDiamon2Objects2.length = 0;
gdjs.PausaCode.GDDiamon3Objects1.length = 0;
gdjs.PausaCode.GDDiamon3Objects2.length = 0;
gdjs.PausaCode.GDDiamon4Objects1.length = 0;
gdjs.PausaCode.GDDiamon4Objects2.length = 0;
gdjs.PausaCode.GDknight_9595staticObjects1.length = 0;
gdjs.PausaCode.GDknight_9595staticObjects2.length = 0;
gdjs.PausaCode.GDsoldier_9595staticObjects1.length = 0;
gdjs.PausaCode.GDsoldier_9595staticObjects2.length = 0;
gdjs.PausaCode.GDLogo_9595UTOMObjects1.length = 0;
gdjs.PausaCode.GDLogo_9595UTOMObjects2.length = 0;


return;

}

gdjs['PausaCode'] = gdjs.PausaCode;
