/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here

name = fileName.split('.')

if(name[1]=='pdf' || name[1]=='docx' ){
    console.log('Store')
}
else{
    if(name[0][0]=='#'){
        console.log('Store')
    }
    else{
        console.log('Delete')
    }
}