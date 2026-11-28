var SHEET_ID='1bKbCuDQDb0jl38ucSTHNEPROnhMoMebb-KsRYGriUB0';
var TAB='Feuille 1';
var TO='academy.dounialeads@gmail.com';
function doPost(e){
  try{
    var d=JSON.parse(e.postData.contents);
    var t=Utilities.formatDate(new Date(),'Africa/Algiers','yyyy-MM-dd HH:mm');
    var sh=SpreadsheetApp.openById(SHEET_ID).getSheetByName(TAB);
    sh.appendRow([t,d.lecture,d.title,d.name,"'"+d.phone,d.email,d.q1,d.q2,d.q3,d.q4,d.q5,'']);
    var body='رد جديد على المحاضرة '+d.lecture+': '+d.title+'\n\n'
      +'الاسم: '+d.name+'\nالواتساب: '+d.phone+'\nالإيميل: '+d.email+'\n\n'
      +'1. 3 حوايج تعبوها:\n'+d.q1+'\n\n'
      +'2. موقف تكرر:\n'+d.q2+'\n\n'
      +'3. 3 قيم وهدف:\n'+d.q3+'\n\n'
      +'4. خطوة 10 دقائق:\n'+d.q4+'\n\n'
      +'5. واجب الأسبوع:\n'+d.q5+'\n\nالتاريخ: '+t;
    MailApp.sendEmail({to:TO,subject:'متابعة باقة التجلي | محاضرة '+d.lecture+' | '+d.name,body:body,replyTo:d.email});
    return ContentService.createTextOutput('ok');
  }catch(err){
    return ContentService.createTextOutput('error: '+err);
  }
}
