gdjs.Nivel1Code = {};
gdjs.Nivel1Code.localVariables = [];
gdjs.Nivel1Code.idToCallbackMap = new Map();
gdjs.Nivel1Code.GDBoundaryObjects1_1final = [];

gdjs.Nivel1Code.GDEnemyObjects1_1final = [];

gdjs.Nivel1Code.GDPlayerObjects1_1final = [];

gdjs.Nivel1Code.GDskeleton1Objects1_1final = [];

gdjs.Nivel1Code.GDskeleton2Objects1_1final = [];

gdjs.Nivel1Code.GDPlayerObjects1= [];
gdjs.Nivel1Code.GDPlayerObjects2= [];
gdjs.Nivel1Code.GDPlatform_9595BridgeObjects1= [];
gdjs.Nivel1Code.GDPlatform_9595BridgeObjects2= [];
gdjs.Nivel1Code.GDPlatform_9595MovingObjects1= [];
gdjs.Nivel1Code.GDPlatform_9595MovingObjects2= [];
gdjs.Nivel1Code.GDCoinObjects1= [];
gdjs.Nivel1Code.GDCoinObjects2= [];
gdjs.Nivel1Code.GDEnemyObjects1= [];
gdjs.Nivel1Code.GDEnemyObjects2= [];
gdjs.Nivel1Code.GDBoundaryObjects1= [];
gdjs.Nivel1Code.GDBoundaryObjects2= [];
gdjs.Nivel1Code.GDTutorialObjects1= [];
gdjs.Nivel1Code.GDTutorialObjects2= [];
gdjs.Nivel1Code.GDUI_9595ScoreObjects1= [];
gdjs.Nivel1Code.GDUI_9595ScoreObjects2= [];
gdjs.Nivel1Code.GDLeftArrowRoundButtonObjects1= [];
gdjs.Nivel1Code.GDLeftArrowRoundButtonObjects2= [];
gdjs.Nivel1Code.GDRightArrowRoundButtonObjects1= [];
gdjs.Nivel1Code.GDRightArrowRoundButtonObjects2= [];
gdjs.Nivel1Code.GDTopArrowRoundButtonObjects1= [];
gdjs.Nivel1Code.GDTopArrowRoundButtonObjects2= [];
gdjs.Nivel1Code.GDTilemap_9595LevelObjects1= [];
gdjs.Nivel1Code.GDTilemap_9595LevelObjects2= [];
gdjs.Nivel1Code.GDBackgroundObjects1= [];
gdjs.Nivel1Code.GDBackgroundObjects2= [];
gdjs.Nivel1Code.GDPerso1Objects1= [];
gdjs.Nivel1Code.GDPerso1Objects2= [];
gdjs.Nivel1Code.GDDiamonObjects1= [];
gdjs.Nivel1Code.GDDiamonObjects2= [];
gdjs.Nivel1Code.GDPlayerObjects1= [];
gdjs.Nivel1Code.GDPlayerObjects2= [];
gdjs.Nivel1Code.GDEnemyObjects1= [];
gdjs.Nivel1Code.GDEnemyObjects2= [];
gdjs.Nivel1Code.GDCoinObjects1= [];
gdjs.Nivel1Code.GDCoinObjects2= [];
gdjs.Nivel1Code.GDBackgroundObjects1= [];
gdjs.Nivel1Code.GDBackgroundObjects2= [];
gdjs.Nivel1Code.GDskeleton1Objects1= [];
gdjs.Nivel1Code.GDskeleton1Objects2= [];
gdjs.Nivel1Code.GDvampireObjects1= [];
gdjs.Nivel1Code.GDvampireObjects2= [];
gdjs.Nivel1Code.GDskeleton2Objects1= [];
gdjs.Nivel1Code.GDskeleton2Objects2= [];
gdjs.Nivel1Code.GDSoldierObjects1= [];
gdjs.Nivel1Code.GDSoldierObjects2= [];
gdjs.Nivel1Code.GDpoltal_9595n2Objects1= [];
gdjs.Nivel1Code.GDpoltal_9595n2Objects2= [];
gdjs.Nivel1Code.GDBoton_9595JugarObjects1= [];
gdjs.Nivel1Code.GDBoton_9595JugarObjects2= [];
gdjs.Nivel1Code.GDDiamon2Objects1= [];
gdjs.Nivel1Code.GDDiamon2Objects2= [];
gdjs.Nivel1Code.GDDiamon3Objects1= [];
gdjs.Nivel1Code.GDDiamon3Objects2= [];
gdjs.Nivel1Code.GDDiamon4Objects1= [];
gdjs.Nivel1Code.GDDiamon4Objects2= [];
gdjs.Nivel1Code.GDknight_9595staticObjects1= [];
gdjs.Nivel1Code.GDknight_9595staticObjects2= [];
gdjs.Nivel1Code.GDsoldier_9595staticObjects1= [];
gdjs.Nivel1Code.GDsoldier_9595staticObjects2= [];
gdjs.Nivel1Code.GDLogo_9595UTOMObjects1= [];
gdjs.Nivel1Code.GDLogo_9595UTOMObjects2= [];


gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Nivel1Code.GDPlayerObjects1});
gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDCoinObjects1Objects = Hashtable.newFrom({"Coin": gdjs.Nivel1Code.GDCoinObjects1});
gdjs.Nivel1Code.eventsList0 = function(runtimeScene) {

{

/* Reuse gdjs.Nivel1Code.GDEnemyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.Nivel1Code.GDTilemap_9595LevelObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.Nivel1Code.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDEnemyObjects1[0].getPointX("Checker")), (( gdjs.Nivel1Code.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDEnemyObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[k] = gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDEnemyObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.Nivel1Code.eventsList1 = function(runtimeScene) {

{

/* Reuse gdjs.Nivel1Code.GDEnemyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.Nivel1Code.GDTilemap_9595LevelObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.Nivel1Code.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDEnemyObjects1[0].getPointX("Checker")), (( gdjs.Nivel1Code.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDEnemyObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[k] = gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDEnemyObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Nivel1Code.GDPlayerObjects2});
gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDEnemyObjects2Objects = Hashtable.newFrom({"Enemy": gdjs.Nivel1Code.GDEnemyObjects2});
gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Nivel1Code.GDPlayerObjects2});
gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDskeleton1Objects2Objects = Hashtable.newFrom({"skeleton1": gdjs.Nivel1Code.GDskeleton1Objects2});
gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Nivel1Code.GDPlayerObjects2});
gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDskeleton2Objects2Objects = Hashtable.newFrom({"skeleton2": gdjs.Nivel1Code.GDskeleton2Objects2});
gdjs.Nivel1Code.asyncCallback19756468 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Nivel1Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Nivel1", false);
}
gdjs.Nivel1Code.localVariables.length = 0;
}
gdjs.Nivel1Code.idToCallbackMap.set(19756468, gdjs.Nivel1Code.asyncCallback19756468);
gdjs.Nivel1Code.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Nivel1Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Nivel1Code.asyncCallback19756468(runtimeScene, asyncObjectsList)), 19756468, asyncObjectsList);
}
}

}


};gdjs.Nivel1Code.eventsList3 = function(runtimeScene) {

};gdjs.Nivel1Code.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.Nivel1Code.GDTilemap_9595LevelObjects1);
/* Reuse gdjs.Nivel1Code.GDskeleton2Objects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.Nivel1Code.GDskeleton2Objects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDskeleton2Objects1[0].getPointX("Checker")), (( gdjs.Nivel1Code.GDskeleton2Objects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDskeleton2Objects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[k] = gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDskeleton2Objects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDskeleton2Objects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDskeleton2Objects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.Nivel1Code.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.Nivel1Code.GDTilemap_9595LevelObjects1);
/* Reuse gdjs.Nivel1Code.GDskeleton2Objects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.Nivel1Code.GDskeleton2Objects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDskeleton2Objects1[0].getPointX("Checker")), (( gdjs.Nivel1Code.GDskeleton2Objects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDskeleton2Objects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[k] = gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDskeleton2Objects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDskeleton2Objects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDskeleton2Objects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.Nivel1Code.eventsList6 = function(runtimeScene) {

};gdjs.Nivel1Code.eventsList7 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.Nivel1Code.GDTilemap_9595LevelObjects1);
/* Reuse gdjs.Nivel1Code.GDskeleton1Objects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.Nivel1Code.GDskeleton1Objects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDskeleton1Objects1[0].getPointX("Checker")), (( gdjs.Nivel1Code.GDskeleton1Objects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDskeleton1Objects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[k] = gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDskeleton1Objects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDskeleton1Objects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDskeleton1Objects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.Nivel1Code.eventsList8 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tilemap_Level"), gdjs.Nivel1Code.GDTilemap_9595LevelObjects1);
/* Reuse gdjs.Nivel1Code.GDskeleton1Objects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDTilemap_9595LevelObjects1.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[i].isCollidingWithPoint((( gdjs.Nivel1Code.GDskeleton1Objects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDskeleton1Objects1[0].getPointX("Checker")), (( gdjs.Nivel1Code.GDskeleton1Objects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDskeleton1Objects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[k] = gdjs.Nivel1Code.GDTilemap_9595LevelObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDTilemap_9595LevelObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDskeleton1Objects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDskeleton1Objects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDskeleton1Objects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.Nivel1Code.eventsList9 = function(runtimeScene) {

};gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Nivel1Code.GDPlayerObjects1});
gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDpoltal_95959595n2Objects1Objects = Hashtable.newFrom({"poltal_n2": gdjs.Nivel1Code.GDpoltal_9595n2Objects1});
gdjs.Nivel1Code.eventsList10 = function(runtimeScene) {

};gdjs.Nivel1Code.eventsList11 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel1Code.GDPlayerObjects1);
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 4, "", 0);
}
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.Nivel1Code.GDPlayerObjects1.length !== 0 ? gdjs.Nivel1Code.GDPlayerObjects1[0] : null), true, "", 0);
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "assets\\song_lv1.mp3", 0, true, 40, 1);
}
}

}


{



}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Boundary"), gdjs.Nivel1Code.GDBoundaryObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel1Code.GDPlayerObjects1);
{gdjs.evtTools.camera.clampCamera(runtimeScene, (( gdjs.Nivel1Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDPlayerObjects1[0].getPointX("")) - 1000, (( gdjs.Nivel1Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDPlayerObjects1[0].getPointY("")) - 1000, (( gdjs.Nivel1Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDPlayerObjects1[0].getPointX("")) + 1000, (( gdjs.Nivel1Code.GDBoundaryObjects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDBoundaryObjects1[0].getPointY("")), "", 0);
}
}

}


{



}


{

gdjs.copyArray(runtimeScene.getObjects("Coin"), gdjs.Nivel1Code.GDCoinObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel1Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDPlayerObjects1Objects, gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDCoinObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDCoinObjects1 */
gdjs.copyArray(runtimeScene.getObjects("UI_Score"), gdjs.Nivel1Code.GDUI_9595ScoreObjects1);
{for(var i = 0, len = gdjs.Nivel1Code.GDCoinObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDCoinObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).add(1);
}
{for(var i = 0, len = gdjs.Nivel1Code.GDUI_9595ScoreObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDUI_9595ScoreObjects1[i].getBehavior("Text").setText("Score: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "coin.wav", false, 50, 1);
}
}

}


{



}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Nivel1Code.GDEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDEnemyObjects1.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDEnemyObjects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDEnemyObjects1[k] = gdjs.Nivel1Code.GDEnemyObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDEnemyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDEnemyObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.Nivel1Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Nivel1Code.GDEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDEnemyObjects1.length;i<l;++i) {
    if ( !(gdjs.Nivel1Code.GDEnemyObjects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDEnemyObjects1[k] = gdjs.Nivel1Code.GDEnemyObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDEnemyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDEnemyObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.Nivel1Code.eventsList1(runtimeScene);} //End of subevents
}

}


{



}


{

gdjs.Nivel1Code.GDBoundaryObjects1.length = 0;

gdjs.Nivel1Code.GDEnemyObjects1.length = 0;

gdjs.Nivel1Code.GDPlayerObjects1.length = 0;

gdjs.Nivel1Code.GDskeleton1Objects1.length = 0;

gdjs.Nivel1Code.GDskeleton2Objects1.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.Nivel1Code.GDBoundaryObjects1_1final.length = 0;
gdjs.Nivel1Code.GDEnemyObjects1_1final.length = 0;
gdjs.Nivel1Code.GDPlayerObjects1_1final.length = 0;
gdjs.Nivel1Code.GDskeleton1Objects1_1final.length = 0;
gdjs.Nivel1Code.GDskeleton2Objects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Nivel1Code.GDEnemyObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel1Code.GDPlayerObjects2);
isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDPlayerObjects2Objects, gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDEnemyObjects2Objects, false, runtimeScene, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Nivel1Code.GDEnemyObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel1Code.GDEnemyObjects1_1final.indexOf(gdjs.Nivel1Code.GDEnemyObjects2[j]) === -1 )
            gdjs.Nivel1Code.GDEnemyObjects1_1final.push(gdjs.Nivel1Code.GDEnemyObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Nivel1Code.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel1Code.GDPlayerObjects1_1final.indexOf(gdjs.Nivel1Code.GDPlayerObjects2[j]) === -1 )
            gdjs.Nivel1Code.GDPlayerObjects1_1final.push(gdjs.Nivel1Code.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Boundary"), gdjs.Nivel1Code.GDBoundaryObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel1Code.GDPlayerObjects2);
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDPlayerObjects2[i].getY() > (( gdjs.Nivel1Code.GDBoundaryObjects2.length === 0 ) ? 0 :gdjs.Nivel1Code.GDBoundaryObjects2[0].getPointY("")) ) {
        isConditionTrue_1 = true;
        gdjs.Nivel1Code.GDPlayerObjects2[k] = gdjs.Nivel1Code.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDPlayerObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Nivel1Code.GDBoundaryObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel1Code.GDBoundaryObjects1_1final.indexOf(gdjs.Nivel1Code.GDBoundaryObjects2[j]) === -1 )
            gdjs.Nivel1Code.GDBoundaryObjects1_1final.push(gdjs.Nivel1Code.GDBoundaryObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Nivel1Code.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel1Code.GDPlayerObjects1_1final.indexOf(gdjs.Nivel1Code.GDPlayerObjects2[j]) === -1 )
            gdjs.Nivel1Code.GDPlayerObjects1_1final.push(gdjs.Nivel1Code.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel1Code.GDPlayerObjects2);
gdjs.copyArray(runtimeScene.getObjects("skeleton1"), gdjs.Nivel1Code.GDskeleton1Objects2);
isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDPlayerObjects2Objects, gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDskeleton1Objects2Objects, false, runtimeScene, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Nivel1Code.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel1Code.GDPlayerObjects1_1final.indexOf(gdjs.Nivel1Code.GDPlayerObjects2[j]) === -1 )
            gdjs.Nivel1Code.GDPlayerObjects1_1final.push(gdjs.Nivel1Code.GDPlayerObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Nivel1Code.GDskeleton1Objects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel1Code.GDskeleton1Objects1_1final.indexOf(gdjs.Nivel1Code.GDskeleton1Objects2[j]) === -1 )
            gdjs.Nivel1Code.GDskeleton1Objects1_1final.push(gdjs.Nivel1Code.GDskeleton1Objects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Boundary"), gdjs.Nivel1Code.GDBoundaryObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel1Code.GDPlayerObjects2);
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDPlayerObjects2[i].getY() > (( gdjs.Nivel1Code.GDBoundaryObjects2.length === 0 ) ? 0 :gdjs.Nivel1Code.GDBoundaryObjects2[0].getPointY("")) ) {
        isConditionTrue_1 = true;
        gdjs.Nivel1Code.GDPlayerObjects2[k] = gdjs.Nivel1Code.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDPlayerObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Nivel1Code.GDBoundaryObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel1Code.GDBoundaryObjects1_1final.indexOf(gdjs.Nivel1Code.GDBoundaryObjects2[j]) === -1 )
            gdjs.Nivel1Code.GDBoundaryObjects1_1final.push(gdjs.Nivel1Code.GDBoundaryObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Nivel1Code.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel1Code.GDPlayerObjects1_1final.indexOf(gdjs.Nivel1Code.GDPlayerObjects2[j]) === -1 )
            gdjs.Nivel1Code.GDPlayerObjects1_1final.push(gdjs.Nivel1Code.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel1Code.GDPlayerObjects2);
gdjs.copyArray(runtimeScene.getObjects("skeleton2"), gdjs.Nivel1Code.GDskeleton2Objects2);
isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDPlayerObjects2Objects, gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDskeleton2Objects2Objects, false, runtimeScene, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Nivel1Code.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel1Code.GDPlayerObjects1_1final.indexOf(gdjs.Nivel1Code.GDPlayerObjects2[j]) === -1 )
            gdjs.Nivel1Code.GDPlayerObjects1_1final.push(gdjs.Nivel1Code.GDPlayerObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Nivel1Code.GDskeleton2Objects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel1Code.GDskeleton2Objects1_1final.indexOf(gdjs.Nivel1Code.GDskeleton2Objects2[j]) === -1 )
            gdjs.Nivel1Code.GDskeleton2Objects1_1final.push(gdjs.Nivel1Code.GDskeleton2Objects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Boundary"), gdjs.Nivel1Code.GDBoundaryObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel1Code.GDPlayerObjects2);
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDPlayerObjects2[i].getY() > (( gdjs.Nivel1Code.GDBoundaryObjects2.length === 0 ) ? 0 :gdjs.Nivel1Code.GDBoundaryObjects2[0].getPointY("")) ) {
        isConditionTrue_1 = true;
        gdjs.Nivel1Code.GDPlayerObjects2[k] = gdjs.Nivel1Code.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDPlayerObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Nivel1Code.GDBoundaryObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel1Code.GDBoundaryObjects1_1final.indexOf(gdjs.Nivel1Code.GDBoundaryObjects2[j]) === -1 )
            gdjs.Nivel1Code.GDBoundaryObjects1_1final.push(gdjs.Nivel1Code.GDBoundaryObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Nivel1Code.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Nivel1Code.GDPlayerObjects1_1final.indexOf(gdjs.Nivel1Code.GDPlayerObjects2[j]) === -1 )
            gdjs.Nivel1Code.GDPlayerObjects1_1final.push(gdjs.Nivel1Code.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.Nivel1Code.GDBoundaryObjects1_1final, gdjs.Nivel1Code.GDBoundaryObjects1);
gdjs.copyArray(gdjs.Nivel1Code.GDEnemyObjects1_1final, gdjs.Nivel1Code.GDEnemyObjects1);
gdjs.copyArray(gdjs.Nivel1Code.GDPlayerObjects1_1final, gdjs.Nivel1Code.GDPlayerObjects1);
gdjs.copyArray(gdjs.Nivel1Code.GDskeleton1Objects1_1final, gdjs.Nivel1Code.GDskeleton1Objects1);
gdjs.copyArray(gdjs.Nivel1Code.GDskeleton2Objects1_1final, gdjs.Nivel1Code.GDskeleton2Objects1);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Death");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel1Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDPlayerObjects1[i].getBehavior("Animation").getAnimationName() == "Death" ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDPlayerObjects1[k] = gdjs.Nivel1Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(19756036);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDPlayerObjects1 */
{gdjs.evtTools.sound.playSound(runtimeScene, "hurt.wav", false, 50, 1);
}
{for(var i = 0, len = gdjs.Nivel1Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDPlayerObjects1[i].activateBehavior("PlatformerObject", false);
}
}

{ //Subevents
gdjs.Nivel1Code.eventsList2(runtimeScene);} //End of subevents
}

}


{



}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.systemInfo.hasTouchScreen(runtimeScene));
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LeftArrowRoundButton"), gdjs.Nivel1Code.GDLeftArrowRoundButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("RightArrowRoundButton"), gdjs.Nivel1Code.GDRightArrowRoundButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("TopArrowRoundButton"), gdjs.Nivel1Code.GDTopArrowRoundButtonObjects1);
{for(var i = 0, len = gdjs.Nivel1Code.GDLeftArrowRoundButtonObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDLeftArrowRoundButtonObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.Nivel1Code.GDRightArrowRoundButtonObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDRightArrowRoundButtonObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.Nivel1Code.GDTopArrowRoundButtonObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDTopArrowRoundButtonObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LeftArrowRoundButton"), gdjs.Nivel1Code.GDLeftArrowRoundButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDLeftArrowRoundButtonObjects1.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDLeftArrowRoundButtonObjects1[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDLeftArrowRoundButtonObjects1[k] = gdjs.Nivel1Code.GDLeftArrowRoundButtonObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDLeftArrowRoundButtonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel1Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Nivel1Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").simulateControl("Left");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("RightArrowRoundButton"), gdjs.Nivel1Code.GDRightArrowRoundButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDRightArrowRoundButtonObjects1.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDRightArrowRoundButtonObjects1[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDRightArrowRoundButtonObjects1[k] = gdjs.Nivel1Code.GDRightArrowRoundButtonObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDRightArrowRoundButtonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel1Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Nivel1Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").simulateControl("Right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TopArrowRoundButton"), gdjs.Nivel1Code.GDTopArrowRoundButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDTopArrowRoundButtonObjects1.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDTopArrowRoundButtonObjects1[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDTopArrowRoundButtonObjects1[k] = gdjs.Nivel1Code.GDTopArrowRoundButtonObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDTopArrowRoundButtonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel1Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Nivel1Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").simulateControl("Jump");
}
}
}

}


{


gdjs.Nivel1Code.eventsList3(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("skeleton2"), gdjs.Nivel1Code.GDskeleton2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDskeleton2Objects1.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDskeleton2Objects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDskeleton2Objects1[k] = gdjs.Nivel1Code.GDskeleton2Objects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDskeleton2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDskeleton2Objects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDskeleton2Objects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDskeleton2Objects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.Nivel1Code.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("skeleton2"), gdjs.Nivel1Code.GDskeleton2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDskeleton2Objects1.length;i<l;++i) {
    if ( !(gdjs.Nivel1Code.GDskeleton2Objects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDskeleton2Objects1[k] = gdjs.Nivel1Code.GDskeleton2Objects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDskeleton2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDskeleton2Objects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDskeleton2Objects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDskeleton2Objects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.Nivel1Code.eventsList5(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


gdjs.Nivel1Code.eventsList6(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("skeleton1"), gdjs.Nivel1Code.GDskeleton1Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDskeleton1Objects1.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDskeleton1Objects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDskeleton1Objects1[k] = gdjs.Nivel1Code.GDskeleton1Objects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDskeleton1Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDskeleton1Objects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDskeleton1Objects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDskeleton1Objects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.Nivel1Code.eventsList7(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("skeleton1"), gdjs.Nivel1Code.GDskeleton1Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDskeleton1Objects1.length;i<l;++i) {
    if ( !(gdjs.Nivel1Code.GDskeleton1Objects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDskeleton1Objects1[k] = gdjs.Nivel1Code.GDskeleton1Objects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDskeleton1Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDskeleton1Objects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDskeleton1Objects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDskeleton1Objects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.Nivel1Code.eventsList8(runtimeScene);} //End of subevents
}

}


{


gdjs.Nivel1Code.eventsList9(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Nivel1Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("poltal_n2"), gdjs.Nivel1Code.GDpoltal_9595n2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDPlayerObjects1Objects, gdjs.Nivel1Code.mapOfGDgdjs_9546Nivel1Code_9546GDpoltal_95959595n2Objects1Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDpoltal_9595n2Objects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDpoltal_9595n2Objects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDpoltal_9595n2Objects1[i].getBehavior("Animation").setAnimationName("portal_giro");
}
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Nivel2", false);
}
}

}


{


gdjs.Nivel1Code.eventsList10(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Escape");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "Pausa");
}
}

}


};

gdjs.Nivel1Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Nivel1Code.GDPlayerObjects1.length = 0;
gdjs.Nivel1Code.GDPlayerObjects2.length = 0;
gdjs.Nivel1Code.GDPlatform_9595BridgeObjects1.length = 0;
gdjs.Nivel1Code.GDPlatform_9595BridgeObjects2.length = 0;
gdjs.Nivel1Code.GDPlatform_9595MovingObjects1.length = 0;
gdjs.Nivel1Code.GDPlatform_9595MovingObjects2.length = 0;
gdjs.Nivel1Code.GDCoinObjects1.length = 0;
gdjs.Nivel1Code.GDCoinObjects2.length = 0;
gdjs.Nivel1Code.GDEnemyObjects1.length = 0;
gdjs.Nivel1Code.GDEnemyObjects2.length = 0;
gdjs.Nivel1Code.GDBoundaryObjects1.length = 0;
gdjs.Nivel1Code.GDBoundaryObjects2.length = 0;
gdjs.Nivel1Code.GDTutorialObjects1.length = 0;
gdjs.Nivel1Code.GDTutorialObjects2.length = 0;
gdjs.Nivel1Code.GDUI_9595ScoreObjects1.length = 0;
gdjs.Nivel1Code.GDUI_9595ScoreObjects2.length = 0;
gdjs.Nivel1Code.GDLeftArrowRoundButtonObjects1.length = 0;
gdjs.Nivel1Code.GDLeftArrowRoundButtonObjects2.length = 0;
gdjs.Nivel1Code.GDRightArrowRoundButtonObjects1.length = 0;
gdjs.Nivel1Code.GDRightArrowRoundButtonObjects2.length = 0;
gdjs.Nivel1Code.GDTopArrowRoundButtonObjects1.length = 0;
gdjs.Nivel1Code.GDTopArrowRoundButtonObjects2.length = 0;
gdjs.Nivel1Code.GDTilemap_9595LevelObjects1.length = 0;
gdjs.Nivel1Code.GDTilemap_9595LevelObjects2.length = 0;
gdjs.Nivel1Code.GDBackgroundObjects1.length = 0;
gdjs.Nivel1Code.GDBackgroundObjects2.length = 0;
gdjs.Nivel1Code.GDPerso1Objects1.length = 0;
gdjs.Nivel1Code.GDPerso1Objects2.length = 0;
gdjs.Nivel1Code.GDDiamonObjects1.length = 0;
gdjs.Nivel1Code.GDDiamonObjects2.length = 0;
gdjs.Nivel1Code.GDPlayerObjects1.length = 0;
gdjs.Nivel1Code.GDPlayerObjects2.length = 0;
gdjs.Nivel1Code.GDEnemyObjects1.length = 0;
gdjs.Nivel1Code.GDEnemyObjects2.length = 0;
gdjs.Nivel1Code.GDCoinObjects1.length = 0;
gdjs.Nivel1Code.GDCoinObjects2.length = 0;
gdjs.Nivel1Code.GDBackgroundObjects1.length = 0;
gdjs.Nivel1Code.GDBackgroundObjects2.length = 0;
gdjs.Nivel1Code.GDskeleton1Objects1.length = 0;
gdjs.Nivel1Code.GDskeleton1Objects2.length = 0;
gdjs.Nivel1Code.GDvampireObjects1.length = 0;
gdjs.Nivel1Code.GDvampireObjects2.length = 0;
gdjs.Nivel1Code.GDskeleton2Objects1.length = 0;
gdjs.Nivel1Code.GDskeleton2Objects2.length = 0;
gdjs.Nivel1Code.GDSoldierObjects1.length = 0;
gdjs.Nivel1Code.GDSoldierObjects2.length = 0;
gdjs.Nivel1Code.GDpoltal_9595n2Objects1.length = 0;
gdjs.Nivel1Code.GDpoltal_9595n2Objects2.length = 0;
gdjs.Nivel1Code.GDBoton_9595JugarObjects1.length = 0;
gdjs.Nivel1Code.GDBoton_9595JugarObjects2.length = 0;
gdjs.Nivel1Code.GDDiamon2Objects1.length = 0;
gdjs.Nivel1Code.GDDiamon2Objects2.length = 0;
gdjs.Nivel1Code.GDDiamon3Objects1.length = 0;
gdjs.Nivel1Code.GDDiamon3Objects2.length = 0;
gdjs.Nivel1Code.GDDiamon4Objects1.length = 0;
gdjs.Nivel1Code.GDDiamon4Objects2.length = 0;
gdjs.Nivel1Code.GDknight_9595staticObjects1.length = 0;
gdjs.Nivel1Code.GDknight_9595staticObjects2.length = 0;
gdjs.Nivel1Code.GDsoldier_9595staticObjects1.length = 0;
gdjs.Nivel1Code.GDsoldier_9595staticObjects2.length = 0;
gdjs.Nivel1Code.GDLogo_9595UTOMObjects1.length = 0;
gdjs.Nivel1Code.GDLogo_9595UTOMObjects2.length = 0;

gdjs.Nivel1Code.eventsList11(runtimeScene);
gdjs.Nivel1Code.GDPlayerObjects1.length = 0;
gdjs.Nivel1Code.GDPlayerObjects2.length = 0;
gdjs.Nivel1Code.GDPlatform_9595BridgeObjects1.length = 0;
gdjs.Nivel1Code.GDPlatform_9595BridgeObjects2.length = 0;
gdjs.Nivel1Code.GDPlatform_9595MovingObjects1.length = 0;
gdjs.Nivel1Code.GDPlatform_9595MovingObjects2.length = 0;
gdjs.Nivel1Code.GDCoinObjects1.length = 0;
gdjs.Nivel1Code.GDCoinObjects2.length = 0;
gdjs.Nivel1Code.GDEnemyObjects1.length = 0;
gdjs.Nivel1Code.GDEnemyObjects2.length = 0;
gdjs.Nivel1Code.GDBoundaryObjects1.length = 0;
gdjs.Nivel1Code.GDBoundaryObjects2.length = 0;
gdjs.Nivel1Code.GDTutorialObjects1.length = 0;
gdjs.Nivel1Code.GDTutorialObjects2.length = 0;
gdjs.Nivel1Code.GDUI_9595ScoreObjects1.length = 0;
gdjs.Nivel1Code.GDUI_9595ScoreObjects2.length = 0;
gdjs.Nivel1Code.GDLeftArrowRoundButtonObjects1.length = 0;
gdjs.Nivel1Code.GDLeftArrowRoundButtonObjects2.length = 0;
gdjs.Nivel1Code.GDRightArrowRoundButtonObjects1.length = 0;
gdjs.Nivel1Code.GDRightArrowRoundButtonObjects2.length = 0;
gdjs.Nivel1Code.GDTopArrowRoundButtonObjects1.length = 0;
gdjs.Nivel1Code.GDTopArrowRoundButtonObjects2.length = 0;
gdjs.Nivel1Code.GDTilemap_9595LevelObjects1.length = 0;
gdjs.Nivel1Code.GDTilemap_9595LevelObjects2.length = 0;
gdjs.Nivel1Code.GDBackgroundObjects1.length = 0;
gdjs.Nivel1Code.GDBackgroundObjects2.length = 0;
gdjs.Nivel1Code.GDPerso1Objects1.length = 0;
gdjs.Nivel1Code.GDPerso1Objects2.length = 0;
gdjs.Nivel1Code.GDDiamonObjects1.length = 0;
gdjs.Nivel1Code.GDDiamonObjects2.length = 0;
gdjs.Nivel1Code.GDPlayerObjects1.length = 0;
gdjs.Nivel1Code.GDPlayerObjects2.length = 0;
gdjs.Nivel1Code.GDEnemyObjects1.length = 0;
gdjs.Nivel1Code.GDEnemyObjects2.length = 0;
gdjs.Nivel1Code.GDCoinObjects1.length = 0;
gdjs.Nivel1Code.GDCoinObjects2.length = 0;
gdjs.Nivel1Code.GDBackgroundObjects1.length = 0;
gdjs.Nivel1Code.GDBackgroundObjects2.length = 0;
gdjs.Nivel1Code.GDskeleton1Objects1.length = 0;
gdjs.Nivel1Code.GDskeleton1Objects2.length = 0;
gdjs.Nivel1Code.GDvampireObjects1.length = 0;
gdjs.Nivel1Code.GDvampireObjects2.length = 0;
gdjs.Nivel1Code.GDskeleton2Objects1.length = 0;
gdjs.Nivel1Code.GDskeleton2Objects2.length = 0;
gdjs.Nivel1Code.GDSoldierObjects1.length = 0;
gdjs.Nivel1Code.GDSoldierObjects2.length = 0;
gdjs.Nivel1Code.GDpoltal_9595n2Objects1.length = 0;
gdjs.Nivel1Code.GDpoltal_9595n2Objects2.length = 0;
gdjs.Nivel1Code.GDBoton_9595JugarObjects1.length = 0;
gdjs.Nivel1Code.GDBoton_9595JugarObjects2.length = 0;
gdjs.Nivel1Code.GDDiamon2Objects1.length = 0;
gdjs.Nivel1Code.GDDiamon2Objects2.length = 0;
gdjs.Nivel1Code.GDDiamon3Objects1.length = 0;
gdjs.Nivel1Code.GDDiamon3Objects2.length = 0;
gdjs.Nivel1Code.GDDiamon4Objects1.length = 0;
gdjs.Nivel1Code.GDDiamon4Objects2.length = 0;
gdjs.Nivel1Code.GDknight_9595staticObjects1.length = 0;
gdjs.Nivel1Code.GDknight_9595staticObjects2.length = 0;
gdjs.Nivel1Code.GDsoldier_9595staticObjects1.length = 0;
gdjs.Nivel1Code.GDsoldier_9595staticObjects2.length = 0;
gdjs.Nivel1Code.GDLogo_9595UTOMObjects1.length = 0;
gdjs.Nivel1Code.GDLogo_9595UTOMObjects2.length = 0;


return;

}

gdjs['Nivel1Code'] = gdjs.Nivel1Code;
