gdjs.Untitled_32sceneCode = {};
gdjs.Untitled_32sceneCode.localVariables = [];
gdjs.Untitled_32sceneCode.idToCallbackMap = new Map();
gdjs.Untitled_32sceneCode.GDmetronedazolObjects1= [];
gdjs.Untitled_32sceneCode.GDmetronedazolObjects2= [];
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1= [];
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects2= [];
gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects1= [];
gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects2= [];
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1= [];
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2= [];
gdjs.Untitled_32sceneCode.GDNewSprite2Objects1= [];
gdjs.Untitled_32sceneCode.GDNewSprite2Objects2= [];
gdjs.Untitled_32sceneCode.GDNewSprite3Objects1= [];
gdjs.Untitled_32sceneCode.GDNewSprite3Objects2= [];
gdjs.Untitled_32sceneCode.GDNewTextObjects1= [];
gdjs.Untitled_32sceneCode.GDNewTextObjects2= [];
gdjs.Untitled_32sceneCode.GDNewText2Objects1= [];
gdjs.Untitled_32sceneCode.GDNewText2Objects2= [];
gdjs.Untitled_32sceneCode.GDNewText3Objects1= [];
gdjs.Untitled_32sceneCode.GDNewText3Objects2= [];
gdjs.Untitled_32sceneCode.GDNewText4Objects1= [];
gdjs.Untitled_32sceneCode.GDNewText4Objects2= [];
gdjs.Untitled_32sceneCode.GDNewText5Objects1= [];
gdjs.Untitled_32sceneCode.GDNewText5Objects2= [];
gdjs.Untitled_32sceneCode.GDNewText6Objects1= [];
gdjs.Untitled_32sceneCode.GDNewText6Objects2= [];
gdjs.Untitled_32sceneCode.GDNewText7Objects1= [];
gdjs.Untitled_32sceneCode.GDNewText7Objects2= [];
gdjs.Untitled_32sceneCode.GDNewText8Objects1= [];
gdjs.Untitled_32sceneCode.GDNewText8Objects2= [];
gdjs.Untitled_32sceneCode.GDNewText9Objects1= [];
gdjs.Untitled_32sceneCode.GDNewText9Objects2= [];
gdjs.Untitled_32sceneCode.GDNewText10Objects1= [];
gdjs.Untitled_32sceneCode.GDNewText10Objects2= [];
gdjs.Untitled_32sceneCode.GDNewText11Objects1= [];
gdjs.Untitled_32sceneCode.GDNewText11Objects2= [];
gdjs.Untitled_32sceneCode.GDNewSprite4Objects1= [];
gdjs.Untitled_32sceneCode.GDNewSprite4Objects2= [];
gdjs.Untitled_32sceneCode.GDNewSprite5Objects1= [];
gdjs.Untitled_32sceneCode.GDNewSprite5Objects2= [];
gdjs.Untitled_32sceneCode.GDNewSprite6Objects1= [];
gdjs.Untitled_32sceneCode.GDNewSprite6Objects2= [];
gdjs.Untitled_32sceneCode.GDNewSprite7Objects1= [];
gdjs.Untitled_32sceneCode.GDNewSprite7Objects2= [];
gdjs.Untitled_32sceneCode.GDNewSprite8Objects1= [];
gdjs.Untitled_32sceneCode.GDNewSprite8Objects2= [];
gdjs.Untitled_32sceneCode.GDOrangeBubbleButtonObjects1= [];
gdjs.Untitled_32sceneCode.GDOrangeBubbleButtonObjects2= [];


gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs.Untitled_32sceneCode.GDNewSprite2Objects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.Untitled_32sceneCode.GDNewSpriteObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs.Untitled_32sceneCode.GDNewSprite2Objects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.Untitled_32sceneCode.GDNewSpriteObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSprite6Objects1Objects = Hashtable.newFrom({"NewSprite6": gdjs.Untitled_32sceneCode.GDNewSprite6Objects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs.Untitled_32sceneCode.GDNewSprite2Objects1});
gdjs.Untitled_32sceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("metronedazol_loops"), gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getAnimationFrame() == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[k] = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[k] = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1 */
gdjs.copyArray(runtimeScene.getObjects("ml_spoonfull"), gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ml_spoonfull"), gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Untitled_32sceneCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Untitled_32sceneCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSprite2Objects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSpriteObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Untitled_32sceneCode.GDNewSprite3Objects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDNewSprite3Objects1[i].rotateTowardAngle(-24, 40, runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Untitled_32sceneCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Untitled_32sceneCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSprite2Objects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSpriteObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Untitled_32sceneCode.GDNewSprite3Objects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDNewSprite3Objects1[i].rotateTowardAngle(30, 40, runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Untitled_32sceneCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.Untitled_32sceneCode.GDNewSprite5Objects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDNewSprite5Objects1[i].putAroundObject((gdjs.Untitled_32sceneCode.GDNewSprite2Objects1.length !== 0 ? gdjs.Untitled_32sceneCode.GDNewSprite2Objects1[0] : null), 0, 0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.Untitled_32sceneCode.GDNewSprite5Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDNewSprite5Objects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDNewSprite5Objects1[i].getBehavior("Draggable").isDragged() ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDNewSprite5Objects1[k] = gdjs.Untitled_32sceneCode.GDNewSprite5Objects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDNewSprite5Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDNewSprite5Objects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDNewSprite5Objects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.Untitled_32sceneCode.GDNewSprite5Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDNewSprite5Objects1.length;i<l;++i) {
    if ( !(gdjs.Untitled_32sceneCode.GDNewSprite5Objects1[i].getBehavior("Draggable").isDragged()) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDNewSprite5Objects1[k] = gdjs.Untitled_32sceneCode.GDNewSprite5Objects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDNewSprite5Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDNewSprite5Objects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDNewSprite5Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs.Untitled_32sceneCode.GDNewSprite6Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs.Untitled_32sceneCode.GDNewSprite7Objects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDNewSprite7Objects1[i].putAroundObject((gdjs.Untitled_32sceneCode.GDNewSprite6Objects1.length !== 0 ? gdjs.Untitled_32sceneCode.GDNewSprite6Objects1[0] : null), -40, 0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Untitled_32sceneCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs.Untitled_32sceneCode.GDNewSprite6Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSprite6Objects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSprite2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs.Untitled_32sceneCode.GDNewSprite7Objects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDNewSprite7Objects1[i].getBehavior("Resizable").setWidth(300);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("metronedazol_loops"), gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getAnimationFrame() == 6 ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[k] = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[k] = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1 */
gdjs.copyArray(runtimeScene.getObjects("ml_spoonfull"), gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("metronedazol_loops"), gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getAnimationFrame() == 3 ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[k] = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[k] = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1 */
gdjs.copyArray(runtimeScene.getObjects("ml_spoonfull"), gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs.Untitled_32sceneCode.GDNewSprite8Objects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDNewSprite8Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("metronedazol_loops"), gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getAnimationFrame() == 1 ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[k] = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[k] = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length = k;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs.Untitled_32sceneCode.GDNewSprite8Objects1);
/* Reuse gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDNewSprite8Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("metronedazol_loops"), gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getAnimationFrame() == 2 ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[k] = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[k] = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length = k;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs.Untitled_32sceneCode.GDNewSprite8Objects1);
/* Reuse gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDNewSprite8Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("metronedazol_loops"), gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getAnimationFrame() == 5 ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[k] = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[k] = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length = k;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs.Untitled_32sceneCode.GDNewSprite8Objects1);
/* Reuse gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDNewSprite8Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("OrangeBubbleButton"), gdjs.Untitled_32sceneCode.GDOrangeBubbleButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDOrangeBubbleButtonObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDOrangeBubbleButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDOrangeBubbleButtonObjects1[k] = gdjs.Untitled_32sceneCode.GDOrangeBubbleButtonObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDOrangeBubbleButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene", false);
}
}

}


};

gdjs.Untitled_32sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32sceneCode.GDmetronedazolObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDmetronedazolObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite3Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite3Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewTextObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewTextObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText3Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText3Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText4Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText4Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText5Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText5Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText6Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText6Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText7Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText7Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText8Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText8Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText9Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText9Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText10Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText10Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText11Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText11Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite4Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite4Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite5Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite5Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite6Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite6Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite7Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite7Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite8Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite8Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDOrangeBubbleButtonObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDOrangeBubbleButtonObjects2.length = 0;

gdjs.Untitled_32sceneCode.eventsList0(runtimeScene);
gdjs.Untitled_32sceneCode.GDmetronedazolObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDmetronedazolObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDmetronedazol_9595loopsObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDml_9595spoonfullObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite3Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite3Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewTextObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewTextObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText3Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText3Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText4Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText4Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText5Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText5Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText6Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText6Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText7Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText7Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText8Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText8Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText9Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText9Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText10Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText10Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewText11Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewText11Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite4Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite4Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite5Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite5Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite6Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite6Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite7Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite7Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite8Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite8Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDOrangeBubbleButtonObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDOrangeBubbleButtonObjects2.length = 0;


return;

}

gdjs['Untitled_32sceneCode'] = gdjs.Untitled_32sceneCode;
