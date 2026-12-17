(function() {
    const DIRECTIONS = {
        U: [-1, 0], D: [1, 0], L: [0, -1], R: [0, 1]
    };

    const NAMES = {
        U: "UP", D: "DOWN", L: "LEFT", R: "RIGHT", X: "STUCK"
    };

    const MAZES = [`
AB^ DCA>!| DBC&> ADCB>!|!| ACBD^>& CABD>|&! CABD|^&! AD^BC&>! AC&BD^^! BDAC^>&! ADBC|&^ AB>CD>^! CABD|^!| BCAD^>!|! ABCD|^!|! AB|CD^^ ABCD&|& ABD^& CABD&|^ AC&BD^| BD^CA>&! DBAC|^!|! CDAB|^& CDAB>^!|! CABD^!|!| CABD&!|&! ADBC>^> DCAB&|!|! ABD>^! DBAC&^|! DCAB|&| BD^CA>!| BACD&|^! AD|CB>^! AC^BD^| ACBD|^|!
AC&BD&|! AC|BD>&! BD|CA>^ ADBC&^&! ACD^& CABD&&^ DBC>!|! DBAC&|!| AC|BD|&! CABD>!|!| BDAC^>^! ABD>^ DAC^> DABC^!|^! CADB>!|& ADB>^! DAC^| ABC^^ DCAB&|& BCAD|!|&! ACBD>&^! BCAD|^| CAD|& BD&CA>!|! ABCD||& BDAC^!|!|! BACD>|&! CDAB^!|!|! DCA>!|! AC|BD|^ BCAD^|&! CBD&|! BDAC&^>! ABCD^^&! BAD&^! ADBC&|!|!
DBAC&^!| CAB|!| DAC>&! DCAB|^| AD^BC&|! CADB>&^ CAD&^ AD>BC&>! CAD^>! CABD&&| DCAB&|^! BDAC^>!| ABCD^|& CBAD^>^! AC&BD^|! CDAB&|!|! BDAC&>&! AC^BD&> CBAD^&^ ABDC>^|! DABC&!|!|! CABD>&| AB|CD|& CABD|&>! CABD|&| CDAB^&^! BDAC&^!|! DAC>^! BD> AC^BD^!| AB^CD>&! ABCD^^!| CBAD|^|! DABC&&|! ADBC^|!| CABD|!|^
DABC&!|!| CBD>&! AD>BC|^ CAB&>! BDAC^&>! DCAB^&|! CABD&>&! AD|BC>&! ABDC>|&! AD|BC^&! ACD>!| BCAD>&|! BCAD|^!|! CDAB&>^ CABD|^> DCBA>!|& DBAC>&> CD&! ABCD>>!| ADB>^ BADC>|& CBAD^!|^! CABD^!|^ CABD>!|^! DAC&^ CABD>&>! DACB>&| DC>! DBC|^! BCAD|!|& ACBD^!|!| CAB>!|! DBCA>&> BACD^!|!| DBAC|!|!| AC|BD>^
BACD&^!|! BAC&> AD|BC^^ CBAD^&| BCAD&^>! AB>CD&^! DBAC&^!|! BACD&>!| DBAC^>&! ABCD>!|^ DABC>|^ ABCD>!|^! ACBD^&>! CADB>!|!| AB>DC>&! BCD|^! DAB&|! CABD^^|! AC|BD^& AB^CD^>! DBCA>!|^ ABCD|>&! ACBD>!|!|! CAD^!|! BCAD^!|^ ADCB>&|! ABDC>>^! CABD&!|!|! BA>CD&>! CBAD^|& CABD^^!|! ACDB>!|&! CDAB>^> AD^BC|& BACD>>^ DBAC&|^
ABDC>!|& AD&BC|!|! ADBC^>!|! DABC>^!| ABC^^! DBAC&>^! AC^BD^>! ABCD&>!| AD>BC&^! ABC^&! AB^CD^&! BDA>!|! ABC|!|! CABD||& DABC||!|! DBAC>^| AD^BC^&! BCAD>&> AB&CD|^ AD&BC|^ CDAB&>& ABD^> C BACD&!|& ABC&^! CDAB&|^ DBAC&>^ ACDB>^> CABD&|!| BCAD|&| AD^BC>^! CDAB&|!| DAB&> BC^DA>^ BACD^!|^ DACB>&|!
ADBC|^!| BACD>&| CDAB&^!| ADBC^!|^ BCD>!|! CADB>>!| BDAC&>^! ABCD|>!| AB>DC>^ ABCD^|&! ACDB>^|! DCAB&>!| AD&BC^| DABC>>& CDAB|^>! BAC|^ DABC^>^ CDAB>&|! BA>CD^^! CBDA>&| BCAD>!|& CBAD>!|!|! BCAD|^>! ABC^!|! ABCD|!|!|! CDAB^|!| BACD|!|^ AC&BD>^ BADC>&^! DABC>&>! AD>BC^^ ADCB>&>! ABCD|!|&! CABD>>^ DBAC>^!|! AB^DC>&!
ABCD>^!| DABC|&^ BACD^!|!|! CDAB&^!|! CADB>!|^ ADBC&|& CDAB|^> AC^BD^!|! CDAB^!|^! DAC|^ CDAB|!|&! CDAB^>!| AC>BD^^ BC|DA>^! ACBD|&|! ACBD^>!| BACD||!|! ADB>!| CDAB&>&! CDB>& DCAB&|^ ABCD>^| CADB>>!|! ABCD|&^ CA>DB>& BCDA>^>! ABCD^&^ ADB>&! AB^CD|!| AB>CD&> CD|! DCAB>^!| ABC>& BDAC^>^ DCBA>^>! CAD^!|
DABC^!|& ACBD|!|!|! DCAB>^& BDAC|&| CAD|!| BAD&| CBAD&|^ CDA>!| DABC|>& DABC>&| AC>BD>^! AC^BD^> BACD>&^ DAB|!| ADCB>&^ DACB>&> CDAB|&| BACD&>& BACD|^&! ABCD^>& ACDB>^& ACD>^ ADBC^|& DABC&&> DABC|!|&! ABCD>^>! DABC&!|^! BCAD&|^! ABCD^!|^ AC&BD&^! DBCA>&^ AC|BD>^! CDAB^&> BCAD^&^ ACD^^ AC>DB>^!
AD^BC>!| ACBD|!|& CDAB&^& DABC>>!|! DBAC^&|! ADCB>&| DCAB^!|& CABD&!|!| BADC>|!|! BCD|&! DABC|!|& AC|BD|& AC>BD&^! BDAC^|^ CDAB&^&! CA>DB>^ AB&CD^^ DCAB&|!| DBAC^|^ CABD|&|! ADC>!| BADC>^>! DACB>!|& ABDC>|^ CABD|>!| ACBD^&^ DCAB|!|&! AB&CD|!| DABC&!|&! DBAC&|& AB|CD^^! CABD^!|& AB^! CABD|^!|! BCAD&|& ABDC>^>!
CDBA>^!| BCD&| BACD&|& AC>BD>&! BACD|>!|! BC|DA>& BDAC|!|& DAC&|! CBA>!|! CBAD&|& ACBD^|^ CDAB>!|^! DCBA>^> AD^BC^|! DACB>!|!|! CDAB^&>! CB>DA>^ CBAD|^&! BCAD>&^! CABD&&^! CABD||^! CBAD>!|^! ADBC>&| ABCD>^!|! CABD^!|^! ADBC&|!| DABC|^| DBAC^&> DAC^>! DAC^&! CADB>^& ABCD&^|! CAD&>! BADC>^&! DBC|&! CABD>|!|!
BCDA>&^! AD|BC^& DCAB&^& ABCD>^|! BAC>!| AB&CD^|! BACD>!|^! DABC&^| DBCA>&|! DBAC>!|!| BCAD>^& ADBC&^!| AB&CD>^ BA>CD^^ CADB>|&! DBAC|^>! DABC^&>! ADBC^>!| DABC^>!|! AB^CD&^ BAD|&! ACBD&^!| BAD|& ABCD>^& BCD^>! DCAB|&^ BACD>&^! DACB>>& ABCD&>^ CAD>!| DCAB^>&! DCAB^|&! DAB|& ACBD|^> BDAC&^| DBC>^!
DB> BACD||^ CBAD>!|!| CDAB^!|& BACD>!|^ BACD^>!| CBAD|!|^ ADBC|!|!| DACB>>^ ADBC&|^! CADB>!|&! DBA>!| DCAB^>^! ABD^>! ABCD>|^ AD&BC^!| AD^! AD|BC^> CAB^|! ABD^&! CD> ABDC>^&! DCAB^|^ ADBC|!|^! CBDA>&>! CBAD|!|^! ADBC>^>! ABCD^!|&! BDAC|^!| CABD&|&! BA>DC>&! AB&CD^!| ABC^| AD>BC&^ BACD^>!|! BADC>!|^!
CBAD&>^ AD^BC>&! ACD|& DBAC>!|& DAB&| CADB>|!| AD^BC|^! DBAC|!|^! ABDC>&^! BACD>!|!|! BACD&>^! ACBD|&^ AC|DB>& CBAD&|!| CBAD>^>! BDA>^ ABCD|&| ABDC>|!|! AD|CB>^ AB|DC>^ DBAC>&| BDAC^!|^! BDAC^!|&! BAC&^! DABC&^|! CABD&>^ ABCD&^!| ABD|^! ACDB>!|& BCAD>^|! BDCA>!|^! ADCB>!|&! DACB>&>! CDAB>^|! DAB>!| AB&CD>^!
BDAC|^| DACB>>&! CDAB^>^! CBD^> ABCD^&> BACD>|!|! DBAC&>&! CDAB^|&! AD&BC^^ ACD^> CAB>^ BACD>|^ CABD&^!| BDAC^&|! BDCA>!|!| CABD>&^ DBAC>!|!|! BCAD^!|& ABD^|! CBAD>^| ACB>^ ADBC^&> CABD>^& BCD^> AB^CD^!|! CAD&^! CBA>^ AC>BD>& DBAC^>^ AB>CD^> DBAC|!|^ DCAB^&^! DBC^> BDAC^|& ABCD^^!|! AD^BC^|
DABC^&| CBAD^!|&! ADBC>^!|! BD&CA>^ DBAC>!|&! ABD^!| DBAC|^& ACBD>^|! AC&BD|^ CDAB&^|! DBC^| DCAB^!|!|! ADBC&>^ CABD^>!| BADC>&> ACBD^&> ADBC|^|! BCAD>^!|! CBAD|&^ ABD&| CDBA>!|& ADBC&>^! DBCA>!|!|! ABCD^>^ ABDC>^!| BA>CD>^! BACD^^>! CADB>&^! AB|CD&^! DABC^^!|! DBAC|^> BADC>>!| ABCD>&^! DBCA>!|^! DBAC&>& ABCD^>!|!
BACD&|&! CDAB|!|!|! BACD^>^ BACD&&>! CDA>^ CDAB>^| AC>BD|& BACD|&| CDBA>&>! CDAB^|^! DBC^>! DCBA>^|! AB^CD>& DBAC^&>! BD^CA>^ ACBD&^|! AB>CD>^ BDCA>!|&! CDAB|&^! ABCD&&>! BACD|&|! DACB>!|!| CBAD>^!|! ACBD^>!|! ACD|&! ADC>&! CBAD|&^! ACBD^>&! DCAB|!|^! ABC|^! DBCA>^>! BAD&^ CBAD^>& BDAC|!|!|! ABC|^ DACB>&^
CABD^&| AB&CD|^! ADC>& DCAB&^>! ADBC^|!|! BCAD&^| ACBD&^> CBAD&|!|! BACD^|!|! BC&DA>!|! ABDC>&|! DBAC&^& ACBD|&>! BCAD|^!| DACB>!|^! ADCB>^>! AD&BC&|! BDAC|^>! DBC>& BCAD|&^! DBC>^ ADBC>^!| CABD||!| AB>CD|& BCAD>^>! CBAD^|^ AC|BD^&! DBCA>^> CADB>&| AC&BD&^ ABDC>|& CBAD>&^ AB^CD&> AD^BC|!| BCAD|&|! DAC^|!
ADCB>^& AD|BC&^ DBAC>&|! DAB>^ AB& AD&! CAB^&! CBD|&! CBAD>&| DBAC|&| ADBC>^& CDAB>^>! ABCD|&|! DCAB^|^! DABC&>^! DBAC^!|!| CBAD^|!|! CABD^&>! CABD>&^! AC^DB>!| ACBD|!|^! DABC&&^! DBAC&^> ADCB>!|^ AB^CD&>! BACD|>!| AC^DB>&! CABD||^ ADBC&^| CDAB|^| CADB>^|! BD^CA>^! CAD|!|! CABD^&^! ACBD&>^ BACD|!|!|
ADBC|&| ADBC^&>! CDAB|!|& AC^BD|!| BAD&> BDAC>&^! DBAC^>^! ADBC>&^! DA>! BACD>|^! AD>BC^&! CDAB>!|&! BDA>!| ACBD>!|^ CDBA>!|!| ADBC>&|! CADB>>& CBDA>^&! DAC&> AB&CD^| CDAB&>!| ADBC>^| DABC^|^! DABC&>!| BACD&&> ADBC>!|!|! AD&BC|^! CADB>&>! AB&CD^^! DBAC|^| ACBD&>!| CBDA>&|! CD>! ADBC&^> AD>BC|&! BDCA>!|^
AB>CD^^! AD&BC&^ DABC>|!|! CDAB>^!| AD|BC>& BACD>>& CBAD&^> CABD&^&! BDAC&|&! CABD^>!|! ACDB>^| ABCD&&^! ABD|!|! BCD>& AD^BC^>! DABC|^& CAB&> BCD&^ BCAD&>&! BC>DA>^! DABC^^& BDAC|&^! DABC&^!| DBAC^>!|! CABD|^& BCAD^|!|! CBAD&>^! BCAD&^& CDB>!|! ABDC>^| CDA>!|! DACB>>!|! CAB|& BACD&&| ABCD&^| AD>BC>^
DBC>!| BCDA>^&! DBCA>!|&! ACDB>&| AD>CB>&! CBAD^>!|! ADBC^>& CB>DA>^! CBDA>^>! DABC^!|^ BDAC>&|! CBAD|^| BACD&^>! ABCD|&^! CBAD>!|^ DBAC^&^! CABD^!|!|! BCD^&! BCAD>^> DCAB>!|!|! AD&CB>!|! BAD|^ BAD>& AC>BD^^! CAB&| BDAC|!|^ AD&CB>!| AC&DB>!| DCAB|^!| BAC&| CADB>>^ AC|BD^>! ACDB>^!| DCA>& DABC^>&! DABC^^>
CABD>>&! BACD^^> ADCB>!|^! ABCD&|&! BDAC>!|& DCAB^!|^ BAD|^! DCBA>!|^! DBAC^|^! DABC^>& CDBA>^|! BCAD>!|^! AD^BC>^ ADBC&>& BDAC&|& AD&BC^|! CDAB^!|!| BC>DA>&! CDAB|^!|! DBA>!|! CABD&^& DBAC>^!| ABD>!| BAC>& BC&DA>^ ACD^^! BCDA>^& ACBD|^!|! ABCD^&>! BCAD|!|^! DCA>&! ABD|^ ABC&| ADBC>!|^ CABD>|^ CDBA>^&!
DABC^&> BACD>>!| DBCA>^&! BADC>^| CBAD|&|! ACBD|&> BCAD|!|!| ABCD&^&! BDC>^ DCBA>!|!| CBAD^&>! CABD&!|& DABC^|!| BDAC|!|!| BADC>>!|! DBC^!|! ABCD^>&! BDCA>^!| ABCD|&>! DAC>& ACD&^! BADC>>& CDAB^|^ CABD|!|!| ADCB>^!| BADC>^!|! CABD>!|^ CDAB>^&! ADBC|^& BDAC>!|!| AC|DB>^ CABD^^> AC| BCD&^! AB&CD&|! BA>CD>^
BDAC^|&! AD|BC|^! BC> CDAB|^&! AB^CD|!|! DBAC&>!|! BACD|>^! AD|! ADB>& BAC&|! CDAB^>^ DCAB>^!|! DABC|&^! BACD|&^! BDAC^&^! BCAD&^!|! BACD|^& BCAD^|^! CABD|&^! BCA>!|! CAD>^ ACBD|&^! DBCA>^|! CD| CABD|>^! DAB^> DBAC>^>! CDAB|^|! AD^BC&^! BA>DC>^ CDAB|&>! BAC^|! CDBA>!|!|! ADCB>!|& DACB>!|&! BADC>|^
CDAB&^| BACD>^!| DABC&&>! DAC^& CBAD^>^ BACD^|^! BACD|!|^! DBAC|^!| BA>CD^& BCD^!|! BACD&>^ DCAB&>^! CBAD>^&! CBAD>&^! DACB>|& DCA>^! ACBD>^&! DBC&^ BADC>^!| BACD&^& BA>DC>^! CBAD>&> AC^BD>!|! BCDA>^!| BDAC>^&! BACD>>&! BAC>!|! DBC&|! CBAD&>!|! DABC^!|!|! ABCD&&| AB^CD>!| ABC|& ACD^>! ABCD|^&! BA>CD&^
CDBA>^!|! ACD>& DCBA>^!|! ACD^!| AB|CD^> BAD^!|! ACDB>^!|! BACD^^!|! CABD|&> DB>! BACD>|& BCAD^!|^! BDAC>&>! DCB>^! CBD^!| BCDA>!|&! ADBC>&> ABCD^^>! AC^BD^& DCAB|^&! AD|BC^^! DABC>^& BACD^&| DABC|^>! DAC|!|! DBAC|&^ AB^CD|^ BACD>^| DABC>!|& CA>DB>&! AC|BD^^! BACD&^!| BACD|!|!|! ACBD&^| AD>BC^> BACD&|^
DABC&^&! DABC^>^! CBD>^ CBAD^&^! BD^CA>& ACB>^! DBAC>^|! BDCA>&^! BDAC>!|&! BACD>^|! AB&CD&^! BDAC^!|& BCAD>^&! AB^CD^> ADBC&^>! BADC>&| AB|CD^& BDAC>^>! CBAD^|^! AB>DC>& DCA>^ ACBD&|!| DBA>& CDAB^&|! BACD^&^! ACBD>&|! DCBA>!|!|! ABCD>|&! BDAC|&|! AD|BC&>! BCAD^&| DCAB|&> ABDC>|!| AC^BD>&! BCD^^ DABC^|&!
BAC^!|! DCAB|&>! AD|BC|&! CADB>|& DCAB|!|!|! BCDA>^> BC|DA>&! BDAC>&> AB|CD>^! ABCD>>&! DABC>|&! BACD>>^! CABD>|& BAD&|! DABC^^&! ABCD&>^! CDAB>^& ACD>!|! DABC^&^ CAB^| AC|BD&>! BCD&>! BCAD|&>! DCAB>!|^! CAD|&! AC^BD>^! BDCA>&>! ABCD>>!|! ACBD>!|&! DAB^!|! DABC>!|!| BAC|&! ABCD>^&! ABCD|>& DACB>^| DBAC&^>!
BACD>^>! CBDA>^!| ADBC>!|!| BC^DA>!| AD^BC^> DAB&^! DCAB^|!| DCAB&>& BACD||& ACDB>!|!| ADBC|&>! BD|CA>^! DBAC^|!| ADBC^&|! ABD^!|! CBAD&^& BDAC^>& ABC^& AB>CD^^ CDAB>!|& CBAD&>&! ABCD^!|^! BADC>>^! CBAD&^&! BCAD|&^ ABD&>! ADBC&^|! BA>CD|^! BACD|&> BACD^|& DBC^!| CAB>!| AD&BC&| CABD|!|^! ACBD^!|^! ACB>!|
CBAD>&>! CBDA>^|! CBD^| BDAC^|^! BCDA>&^ BDAC^!|^ BACD&^| DC> BDAC^!|!| ACDB>&^ CBDA>^| ACBD&|&! CBD>^! CDAB^>&! CABD^|^! ACBD^|!|! DCAB&^> DCAB^!|^! ADBC^|^! BC^DA>^! ADCB>^| ACBD>^& CAB^!|! AC^BD^|! BC&DA>^! DAC^!|! AC^BD&>! CDAB|&|! AD^BC|^ AC^BD^&! BCAD^&^! AB^CD^| DABC>^!|! AD^BC>& BCD|!| AD&BC>!|
ABCD|!|^! ABCD&!|^ DBCA>!|!| CB>DA>& BDCA>^|! DACB>^|! BDAC|^& ADBC&>&! CDAB&^>! CABD>!|& DBAC|^|! CAB^!| ACBD^|&! DBA>&! DCAB^>!| ACBD|!|&! DABC^^| CBAD>^|! ACD|!|! DAC|!| CABD|^|! BDCA>^!|! ACBD&|^! ABCD|^|! ACDB>&^! AD>BC^& CABD^!|&! CABD&&> CDBA>&^! CDAB>&| ABDC>>!| CBAD>&|! CABD|&^ CAD^| ABC>&! BAD|!|
DCAB^|!|! BDAC>^!|! BCD^| BA>DC>& CBAD|^>! BADC>!|^ BAD^>! AB&DC>^! DCBA>&^! AB^CD^!| DABC&^> DABC|!|!| BD^! BACD&^|! AD|CB>& ACBD&|^ AD>BC^>! DABC>&^ BCAD^&> ABD>&! AD^CB>!|! ACD^!|! BACD>^> ABD^^ ABCD||^! ADBC>!|&! ABCD||!|! CABD||!|! AD^CB>!| BDA>^! BACD|^| CBDA>!|&! ABCD>&| BC|! AD&BC|!| BDAC>!|^!
CABD^>^! AB&DC>!| DBCA>^| DCAB>^&! ABD&^! DBAC|!|!|! DBAC|&^! BCAD^!|!|! ABC>!|! BCA>& CADB>|^! ACBD&|!|! A DBC|!| DABC^&|! CABD^|!|! DABC>!|^ CBD&| DBCA>^& CBDA>&> CABD>>!|! AC^BD|^! ABCD^!|!| AD&BC^^! BACD>!|!| BACD|!|& ABCD|>^ AD^BC>!|! BCDA>!|!| BA> DCAB|!|^ AB>CD&^ BAC>&! AD&BC^!|! ABCD^&|! ACBD|^>!
ABCD|^& BD|CA>& BAD>!|! CDB>&! ABC^>! DCAB>^| CBDA>^& CBAD^&|! BDAC|^&! ABCD|>^! ABCD&^> CDAB>&>! BCD^^! DBA>^! ABCD>|!|! AC&BD|!| DAC>!| BAC|^! BD&CA>^! BAD>^ DABC^!|!| ACD|^! AD|CB>&! AC^BD|& BAC^> CAD&| BA>CD|& AC^BD>& CDBA>&^ DCAB&^&! BDC>& ADCB>!|!|! ADBC|!|&! CBAD&^| BACD|^!| D
DABC||^! CAD^& AC&DB>!|! BCAD^&|! DAB|&! AB&! AB|CD^>! BCAD|&> BA>CD|&! BAD^& DABC|>!| BACD^|&! DACB>^!| AC>BD>^ BAD|!|! ADC>!|! DBAC|!|&! DBAC|&|! AD|BC|^ AC>BD^&! DABC>>^ AD|BC>^! AC|BD|^! ADBC>!|^! DBC^&! DBCA>&^! AC^BD&|! BCAD&^&! CA>DB>^! CBD^!|! AB>CD|^! BC^DA>&! ADBC|^&! CABD&|^! ACD^| BCAD^>&!
`, `
AC>DB>&! DABC>>&! ACBD&>!|! AB&CD&| CABD|>!|! CDAB>!|!| BCDA>!|!|! DCAB&>!|! BAD&>! DCAB&^&! ABCD^&|! BCDA>!|!| BACD^&|! AD|BC>^! DCAB^>& BCD>^! DAB|^ ABCD>>!|! CDBA>^> AB^CD^| BACD^!|^! BACD>>^! CBD^&! CABD^^| AD^BC^!| DCAB>&^ ABCD>&| DABC||^ ACD^&! DBAC&^| AD>! AB^DC>^! BDAC>^|! CABD&>& BACD^^| CABD>|!|
BA>CD^&! AB|CD|^! AD>BC^>! BCAD&|!| BCD^^ CDAB^>&! BD|CA>& DCBA>^&! CBAD^&> BACD|&> ADBC^!|!| AC>! ADBC|&^! ACBD&|^ DABC||&! CBAD|&| BACD^!|&! ADBC>!|!| CDAB|!|^ DBCA>^| AC^BD|!|! DABC>!|^ ABCD>!|!|! AD&BC>!|! BDAC|&^ DBAC^!|^! CBAD|^!| DABC&>&! CBD&> CDAB^&| AC|DB>^! CABD>|& CABD^^&! ADBC^|^! ACB>!|! DAB>!|!
DCAB>&^! DBAC&|&! DCAB|!|!| BCAD&|!|! AB&CD^!|! AD^BC>& BCD>!| AD^BC&^ CDBA>^| DCAB&^> ACBD&>&! DCBA>!|&! CADB>|& CABD^&^ BDAC&>& BDAC&^&! AC|BD&^! DBAC&|!|! BACD^>& BDC>!| DCAB^|!|! AC&BD^!|! ABCD>!|!| AC>BD|&! BCDA>^> ABCD|&> ACB>&! CDAB>&| ACD|^! CBDA>^& BDAC>^> BDAC|&>! DABC&^!|! CDAB^|& AC^BD|^! DCAB^>!|!
ACDB>^&! DCBA>!|^ ACBD&>^! CA>! ACBD^>^! ADBC^&| ABCD^|^ CAB|^! CDAB|&|! DBAC>&^! CABD&|^! DABC&&^ BDAC^|!| ACD>&! BACD^^&! ACD^|! BADC>!|^ ABCD>>&! BACD>^> DABC^^!| DCAB|&^! BAC|^! ADBC^>^! AC|BD&>! AC&BD|!| CDAB|&> DBAC&^>! CAB>&! CAB^> CBAD|&> AD>CB>& CABD>^|! BCAD^>!| DAC&>! ACBD>^& ABCD^^|!
ADCB>&> ABC&^ BACD&^|! BAD>^! BCAD^!|&! DCAB|^|! DCAB|^!|! CABD&|& BCDA>!|& BDAC^&^ DCAB|^>! ACD|^ BDAC&^& BADC>^& CADB>&|! CBD^!|! CABD|!|& DBAC>!|^ ABCD&!|^ DCAB|!|^ DABC|&| DBC|& CBDA>!|& BA> BA>! BA>CD^>! ACD>!|! BC^DA>&! ACBD>&^ DABC|>&! BC& ABD>& DBCA>&>! DBAC^>& AB>CD|^ ABD|!|
BACD||&! BADC>>^ ACD^!|! ADBC&>!| BACD^|^ BACD>&> DABC||!| CABD&>!| CABD^|!|! DACB>^!|! BACD^^|! CBAD&^& DBCA>!|& AB|DC>& ABDC>^& AB|CD^>! BA>CD&> BADC>>&! ABCD>|!|! AB>CD^&! CD^ DAC|!| BACD|!|& AC>BD&> DABC|>!| BDC>&! BD>CA>^ BDAC>&^ AC|BD>& ADBC^|^ BACD^!|& ABCD&>&! ADBC|^| DABC|&>! ACBD>!|!| ACBD>&>
AC^BD&|! CBAD^&|! ACDB>!|!| ABCD^>^! AC^DB>^! BCDA>!|^! BDAC&^> CBAD&^&! CB>DA>&! DAB&>! DABC>>!| ABCD||!| ABCD>!|& BDAC^>& CABD&^!|! DBC^!| B ADBC|^>! ABCD>!|&! BCDA>^|! DAB>^! DABC>!|!|! DACB>!|^ AC&BD|^! DCAB>^&! BD& ABDC>!|!|! CAD^|! DAB^!| ABD|&! AC|BD^> ABD>&! AB^CD&^! AC&! CABD>>^! CADB>^&!
ABCD>|^! DCAB|!|& ABDC>&| BAC^!| BACD>!|&! AD^BC&| DCAB>!|!| ABD&^! CDA>&! CAB&^! BCD^^! AB^CD|& BCAD|!|!|! BDCA>^|! BCAD|^> BCAD&>!|! DCAB|&> BCDA>^| CABD^|& CDBA>&^ BCAD>!|&! DCB>!|! CABD^|!| AB^DC>!|! BDCA>^> AD&CB>^ DBAC|&|! DABC&^>! AB^DC>^ BCA>!| BADC>>^! DAB^!|! CABD>^| AD>CB>^ DAB|&! CBDA>&^
CBAD>^> ABDC>>!| DBAC|!|&! CAB>!| BAC^& AC&BD>^! AC|BD|^! CABD>^!| AC^BD>^ ABCD&!|!| BC&DA>!| DABC>|!| ACBD^!|^! ABCD|^|! CBD&| BC&DA>^! DBAC^!|!|! AD>BC>& DAB>&! DCAB^&^ ABC^>! CAD&> AD^BC|^ BCDA>^!|! DAB^& CABD^|^! DCBA>&^ ADBC^>^ ADBC>&^ AD^BC^!|! ABCD&>!|! DBAC^!|&! ADBC|!|^ CDAB|^!| ADBC&|&! CBD&^
CBD>!|! BCAD>!|^ DCB>&! BACD&!|!|! DBAC>&>! DAC^!|! CAD>& DBAC&^&! BDCA>!|!|! AD&CB>^! ABCD^&^! AC&BD|!|! DBAC^>!| BADC>!|&! DABC|&> DABC^^| BCD|!| AD^CB>!| CBD&>! BDAC|!|&! BAC&^ CABD|^>! DABC>|&! DABC&|^! BACD|^!|! CA>DB>^! DBC|^ ADBC|!|& CBAD&>& BC^DA>!| BCAD^&> AD|BC|& ABDC>&> DABC^&^ CDAB&|^! AB>CD|&!
DACB>&^! ACD|!|! CD& BAC|!|! AB>! AB^CD&| DABC>|& DABC^&|! BDAC|^!|! CAB&^ BD^! ADBC|!|!|! ABCD|!|!| CABD>^&! AB|CD>^ CBAD>^|! CABD|^| ABCD|!|& AC|BD&> DAB^| BCD^!| BADC>!|!| AC^DB>^ BCAD^&^! CDAB^>& CABD^>&! BCAD&^!| CDBA>^>! BD| DCBA>&| ADCB>^&! BAC>&! CB>DA>& ABC^& ADBC^>&! CABD|>&!
AB^CD|^! DACB>^!| CBAD|!|&! BDAC|^|! DBAC|&> DBAC>&^ DAC&^! AB>CD>& BADC>!|!|! CABD&^| BD>! ADBC^&|! DABC||& ACBD^!|& BAC^&! ABCD^|!| DCAB&^| DABC&!|& AD>BC^^! ACBD^|&! AB|CD&>! AD&BC|!| BA>CD|^ CABD&&>! CBAD^>!| BAC|!| CBAD>!|&! AC>BD|^ AB|CD>^! CBAD&|&! ADCB>^| CABD^|&! ACBD^!|^ DABC>^> BC&! ABCD^|!|!
BCAD&^&! AB&CD|!|! BAC|&! AD|CB>& DBAC>^> BDAC^!|!| ADBC^!|^! DACB>>!| BCAD>!|!|! ACBD^|!|! CDB>&! CBDA>^| ACDB>!|^ CBAD^|!| BDAC>!|!|! CBDA>!|^! DAC^!| CBAD&^>! ABCD>&>! ACDB>!|^! ABC>!| CABD^!|&! BACD>&>! CADB>&> CDB>^! BAD^& BCDA>&^ AB^CD^!| BDAC^>!|! DCAB>!|^! DBCA>^& DACB>^&! CBAD>&|! BAD^&! DBC&^! AC>BD>^
AD^BC>!|! ACB>!| DCBA>&|! BDA>^! AC>BD^>! BACD&!|!| BACD^|!| BACD^&>! ADBC&|^ BCAD>&^ DABC&|!|! CBD|^! CBAD|&>! AC&BD^!| BDCA>^| ABCD&&|! DABC&|!| BACD|^> CBAD|!|!| DAB>& DACB>^| CDBA>^& CABD&!|^ ABD^^ AD|BC&>! DBAC^|&! BC| CABD>&|! BACD^>&! BADC>^|! BAC>^ CADB>^| CDBA>&^! BACD|^| ABD>!|! DABC^|&
AB&DC>^! CAB>^! DABC|!|^ AB^CD&|! CBAD^>&! AD>BC|^! DABC>^>! DBAC^!|& BADC>!|& AD> DABC|!|^! BA>CD>& ABCD&^>! BDC>!|! ABCD>&|! BCAD|^&! ADC>^! AB^CD^& CDBA>&> BCAD|&>! BADC>|^! DBC^&! DCAB&>& CADB>!|^! ABC>^ ACBD>&>! CDAB|&^ AC^BD&^! BDCA>&^ ABCD||^ BD>CA>^! ABCD>>& CBAD|^>! ACBD>&| AB|CD>& BAC^>
DBAC|^|! BACD>|!| DABC|^|! BCAD>!|!| CAD^&! CABD^&|! CBD>^! AB^DC>& DCAB>&>! AD&BC^^! AC|! DABC>&|! DAB^|! CBAD&^|! ACBD^|!| BACD|^>! CDBA>!|^ CABD&>^! CBDA>^|! BAC^| DCAB|&>! BAC>^! AC>DB>& ABCD>^&! AD>CB>^! BACD&&|! ABCD^&| BACD&>&! BDCA>&|! ABDC>|!| BAD^|! ABCD&|^! ABCD&^& ABCD>|& ADBC&^& ABDC>^!|!
BACD^&> CDAB^!|&! ABCD&!|&! CAB^| ABC>!|! CAD|&! CDA>^! DBAC|&>! CADB>>&! DCBA>^| CBAD&^!|! BD>CA>& CDAB&^>! AD^CB>^ CABD|^|! AB|DC>^! ACBD|&| BCA>& CABD&!|^! ADCB>&^! BC^! DAB&^! CBDA>!|!|! ACB>& CAD|^ CBDA>!|^ CABD^>& DABC|>!|! ACBD&^>! DABC&!|^ BA>CD^> DCAB>!|&! BACD&!|^! ACBD&^!|! BACD||& AC|BD&^
CABD&>!|! CBD^|! ABCD&>& BACD|^!| CBAD&^| ABCD||!|! ADBC^!|&! DBAC^&^ DBAC^|& DBC|!|! ACBD&|^! ABDC>>&! CADB>|^ AC^BD|^ DCBA>&>! BCDA>&| CBDA>&^! DABC|>^! BACD&|!| BA>DC>& DBC&>! CBD&^! DABC&>^ CDBA>!|^! CA> ABCD^!|!|! BCAD^>&! AB^CD^^ DABC>&^ DACB>^|! DCB>!| ABCD|!|^ BCD&>! BACD^&^ BDC>& CADB>^!|!
BDAC&>^ CDAB>&> CAD&|! ACBD>^> ACBD&^& BCAD^>^ ACBD&|&! DBC&| DAB&^ BAD&|! ABCD|^>! ABCD>|&! DABC|^!| ACBD|^& DCAB>&> ACBD^&|! DABC>|^! BCAD>&| AD|BC&> BCAD&>^ ABDC>&^ BCD>&! AB&DC>!|! ACDB>&|! ADBC>!|&! CBD>& BCAD&>& AC&DB>^! DABC>!|^! CBAD&|^! AB^CD|&! ACDB>&^! CAB^& CDAB>^& AB&! ABCD^!|&
CBD^& ACBD^|& ABCD>&> BD&CA>^! BACD&&^! AD>BC>^! BAD^> BCD|!|! BDC>^! BDAC&|!| CBAD|!|!|! DC> DBAC^!|^ AB>CD>&! CABD^^!| DCBA>^& ADCB>^> DCBA>&^! DABC|!|!| DACB>^>! AD^CB>& BADC>^> BCD^| DBA>& ABCD^!|!| DABC>^|! AD>BC&> CBD^| ABCD>&^ ABD&>! AD^BC&> AD|BC|^ BDAC^|!|! DABC|!|!|! CBA>!| DCAB^!|!|
AB^CD>!|! DABC^|^ AD>BC|& BCAD&^> BACD|>&! DCBA>^!| AC|DB>&! ABDC>&>! CDAB&|& CBDA>!|!| AC&DB>^ CABD>&> AB^CD>^ BACD&^> CABD>>!| DABC|>^ DBAC&|^! BDCA>^&! AC^BD&^ BA>CD|^! BCD>^ AD|BC^>! BCAD|&> DCB>^ BDAC>^& ABCD>>^ DBAC>^& DAC&| CBAD>^& ABDC>!|^ BACD^|& ABC>^! AD& DABC&|^ ABCD^^> BDA>&
ACBD>!|^! AB>CD&^ DCAB>!|^ BAC|& ACBD>&|! ADBC^!|& ADBC>&>! ACBD^!|!|! CABD&^> DAB^&! BC^DA>& CBAD|^!|! AD&BC>!| CABD^^& AD^BC|&! BCAD&>!| DCAB^>^ BACD>^!|! AB|CD>&! ADBC|&> CDAB>!|^ ACBD>^!|! CADB>!|!|! CABD>^> BDAC>&> ACD^| BACD|!|&! CBAD>^!| AC^BD^&! BCAD^|& ABCD>^> AC>DB>^ CAB^!| ACBD|!|!| ADBC&^!|! ABDC>>&
CDAB|!|^! BDAC|^&! DABC||^! BACD||!| CAD>^! BCAD^!|!| DBAC>^&! CADB>^>! CBDA>^> ADBC&^|! ABC&>! ABCD&&^ AD^BC^> ADBC|^!|! BACD>>!|! CAB^!|! DCAB&^!|! ACBD^&| ACD|!| CABD>^!|! BD|! CBAD^!|!|! ABCD>|!| DCAB^|!| DABC&|&! ADB>!|! DBAC>!|^! BCA>^ DABC|^!|! AB>DC>^! ACD&^ ABCD|>^ DACB>|^! ACDB>&> DBAC|!|!|! ADBC^!|!|!
CBAD&^!| CABD||!|! ABCD&!|^! BCAD^>^! BADC>&|! ADBC^&^ ACBD|^!| BDAC^&| AB|CD&> AC^DB>& BC>! BCDA>&> CDAB>!|& CDAB|!|!| BADC>&^ BACD^|&! DABC>&> ADCB>^|! CDAB&>!|! CBDA>!|&! BC>DA>^ DABC|^> ABCD&^> BDAC>!|^! AC>BD^> CBD|& BCA>&! BDA>&! CD^! DABC>&^! CADB>|^! ACBD>^| BDAC&>!|! DCAB>!|& BD|CA>&! DABC>^&!
ABCD^|^! CDAB>&^! ABD&^ BACD&>!|! CABD>>& ABCD||^! BDCA>&| CBAD&>&! CABD|!|&! DBCA>&^! BDAC|^> DABC&&| BCAD^>& BDAC|!|^! ABC>&! BACD^&^! ACBD&>& DCBA>!|!|! BCAD|!|^ CABD|>& AB^CD>^! ACBD&|!|! AB&DC>!| AD|BC&^! BCAD|^& BCAD&|&! DAB|^! DABC|&|! AB&CD&^ ADBC|&|! BACD|&>! ACDB>!|!|! BC|DA>&! DACB>^> AD^BC|!|! DCAB|^>
DABC&>& CDAB^&^ AD&BC&^! BAD^!| DACB>|&! AC^BD^|! ABD^^! AB| BADC>&>! BAD|!|! DBAC|&^! ADC>!|! ABD^| CAD^| ADBC>^|! DCAB^!|^! BDAC>^| CAB&|! ABCD&|!| ACBD|^| AC^BD>&! DCBA>&> BACD&!|^ CADB>>^! AD|BC|&! AD^CB>!|! AC^! DABC&|& CDAB^>!|! CBA>& CBA>^! DAC|& DBC^& BCAD&>^! DCAB|!|!|! ADBC|^&!
DABC^!|!| CDA>& BAD>^ DCAB^!|&! DCAB&>^ AC> BD&! BC|! DCB>& BCAD|&^ DACB>|^ AC^BD>!| DBCA>&| DAC|&! DABC^&^! BCDA>!|^ CABD&^|! BDCA>&>! ABCD&>^! ACDB>^>! AB|CD|&! ABCD&!|& BDAC&|!|! CABD>^>! ABCD&!|!|! CABD||&! AC& ABD&> CABD|>^ DACB>|!| AB^DC>!| CDBA>&|! BD&CA>!| CBDA>^!|! CBAD^!|^ ABCD^^|
CAB|^ CBD|^ AB> BA>CD|& DCAB>^| ADBC|&>! DBAC^&| BDCA>^!|! ADBC&>&! BCD&|! DABC>^| AD^BC^& BCAD|^|! BAD>!|! BD^ ABDC>!|!| CABD>|^! CBAD^!|!| DBC>&! DCAB|^& ACD&| DABC^|!|! ABCD&|^ DBC^|! ABCD&&> AC^DB>!|! DAC>!|! AB&CD>!| ADBC|!|&! CDBA>!|&! BDAC^&> BD^CA>!|! AC^BD|&! ACBD&|& ABCD|^| BACD>^&
CABD>!|& DBA>^ DCAB&|&! ACBD>^>! CBA>&! BC|DA>^ CABD^&> BADC>|!| ABC|&! BD>CA>&! AB>CD^>! DAC>^ AB|DC>&! ABDC>!|&! CBD^>! AC>BD|^! AD^CB>&! AB|CD|^ DABC&^> CB>! BACD|^|! DABC&^& AD&BC>^ DBAC|!|& DACB>|!|! DA> ABCD&|!|! BCAD>^!| BACD&^&! ACBD|!|&! BDAC&|^! AB|! BACD>^>! BACD>^&! ACBD|!|^ ABCD|>!|!
CAB|!|! BADC>|&! ABD^!|! ABCD&^!|! AC^ CAD^> BAD|!| ADC>^ ABDC>|^! AB&DC>^ ACBD>!|&! BCAD&|^ BCAD^|^ BCAD&^|! DBCA>!|!| ABCD|!|^! CDAB>&>! ABCD>>^! AB|CD&^ CABD^^>! AD&BC^!|! DABC>>^ ACDB>&>! BA>CD&^! BDCA>&> BC>DA>& BAC&>! AD|CB>&! AC^BD>^! CAD|^! BCAD^|!| BCAD>&>! AD>BC>&! BDAC^|^! DBAC|^&! ABCD|^!|
ACD&|! BDAC|&> CDAB^|!|! BAD^| AD&BC>^! BCAD^!|!|! DBCA>^!| DCAB&^|! CABD>>!|! BDAC>^!|! DABC>!|!| ADCB>^!|! CBD|!| CABD&|!|! ADBC>!|& DABC^^|! CBAD>&>! AB^CD^|! DAC|^! ACD>^! DABC|^&! AD^ BCAD>^| BACD>!|& CAD&| BC^ DBAC&>!| DACB>>^! CABD&&> A BC^DA>^! DCAB>^|! BDCA>^& BACD&|!|! AC&DB>!|! BDAC>!|^
BAD>&! ADBC>^&! BACD&&^ CDAB^&|! BCA>^! CABD|!|!|! BDAC^!|^ CBAD|^& CDAB>&^ ACBD^|^! ACBD|^>! BC^DA>!|! BCD|^ CAD^& AD&BC&| ABCD||&! CBDA>&> AB|CD^&! AC&BD^^ BAC^!|! AC>BD^& ACBD^&^! BCDA>&>! BDAC&>!| BA>CD|&! ABC&|! BACD>!|!| BDAC&^!| ACD&> BCAD^&|! CDAB^!|^ ACBD&^&! AC>BD&^ CABD^>^ BACD&^| AC^BD&>!
CAB|&! CB> BCAD^&| DBA>&! ABD&|! BACD^^!| CABD>!|&! BACD|>& AB>CD^& CBAD|^> CBD>!| CABD>!|!|! AC&BD&| BCD^|! CBDA>^!| ACD&>! ABCD|>^! DABC>>^! ABD|& AB>CD|^! BDCA>^>! DCAB^>!| BCD|& DCAB|&|! AD|BC>^ DABC>!|&! BACD&!|&! CAB^>! BACD|&^ DBC|!| DABC&>!|! ABCD|^> DABC^!|&! CDAB&|&! BAC^>! ABC^|!
CDAB&>^! DCAB>^>! AB&CD>!|! CABD|!|^! AC&BD>!| AC|BD^^ DBCA>^!|! ABCD^>!| AC^BD|& ADBC>!|^! BCD&> AB>CD&>! DBAC^|!|! CBAD|!|& ACBD^!|&! BDAC>^!| ABDC>>^ BACD||^! DBAC^|!| ABDC>>!|! DABC^>!| DCAB>&|! ADBC|^> BCAD^&>! CABD^>^! ABDC>!|^! ABCD|^& BDAC|&|! BDAC&|^ ADBC^|&! CAD>!|! CABD^|^ BDCA>!|& BAD>!| ABDC>^> DCAB>^>
BCD^& DAB|!|! DCAB>&| CDAB>!|!|! BCDA>&|! CDAB&^> BDAC|^& AC&BD>!|! CDB>^ BAD^>! ADCB>!|!|! AD^CB>^! ABCD^!|^! AC>BD&>! D BACD^>^! CBAD^|&! AB^CD^^! DBA>^! ACBD>!|& DAB^>! CADB>^> CABD&^>! CADB>^!| ACBD|^&! BACD^^& ADBC&>!|! ACBD^>^ ABC|!| DABC^^&! ABC&> DCAB^&| DCAB^&> CDBA>&| CDB>!| BA>CD>&!
ACBD>^!| ADBC^&^! BDAC>&| ABC^!| CABD|&^ ABCD^^& DAC>!| DCAB&^!| CADB>|!|! BACD>&|! BACD|>^ AB>CD^^ DCAB^|& DABC^^>! ABC^> BD|CA>^! CBAD>!|& AC^BD&| CBAD&>!| CAD>&! AD>BC^& AD| DABC>^!|! AC^BD>& CBD|!|! CABD&&|! DABC^|&! AC>BD^&! DCAB^&>! ABCD|>& DCAB&>&! DACB>^& ACDB>&^ CBAD^!|& BDAC&^|! CAB>&
`].map(maze => maze.slice(1, -1).split("\n").map(x => x.split(" ")));

    function setUpCeruleanMazesUI() {
        addTextInput("Current moves (as UDLR, stuck = X)", "moves");
        addChoiceInput("Current hex digit", "hex", Array.from({length: 16}).map((x, i) => i.toString(16).toUpperCase()));
        setResultCallback(getResult);
    }

    function computeInitialMazeNumber() {
        return (edgework.batteriesTotal + edgework.portsTotal + edgework.batteryHolders + edgework.portPlates) % 2;
    }

    function computeStartPos() {
        return [parseInt(edgework.serialNumber[0], 36), parseInt(edgework.serialNumber[1], 36)];
    }

    function computeKeyPos(start) {
        let chars = [...edgework.serialNumber.slice(2)].map(x => parseInt(x, 36));
        let row = chars[0] + chars[1];
        if (row > 35) row = Math.min(chars[0], chars[1]);
        let col = chars[2] + chars[3];
        if (col > 35) col = Math.min(chars[2], chars[3]);
        while (manhattanDistance(start, [row, col]) <= 5 && !(start[0] === row && start[1] === col)) {
            row = ((row - start[0]) * 2 + start[0] + 36) % 36;
            col = ((col - start[1]) * 2 + start[1] + 36) % 36;
        }
        return [row, col];
    }

    function manhattanDistance(pos1, pos2) {
        return Math.abs(pos1[0] - pos2[0]) + Math.abs(pos1[1] - pos2[1]);
    }

    function getHexBits() {
        let value = parseInt(solverFields.hex, 16);
        return {A: (value & 8) > 0, B: (value & 4) > 0, C: (value & 2) > 0, D: (value & 1) > 0};
    }

    function evaluateFormula(formula, bits) {
        let stack = [];
        let left, right;
        for (let c of formula) {
            switch (c) {
                case "A": case "B": case "C": case "D":
                    stack.push(bits[c]);
                    break;
                case "!":
                    stack.push(!stack.pop());
                    break;
                case "|":
                    [right, left] = [stack.pop(), stack.pop()];
                    stack.push(left || right);
                    break;
                case "&":
                    [right, left] = [stack.pop(), stack.pop()];
                    stack.push(left && right);
                    break;
                case "^":
                    [right, left] = [stack.pop(), stack.pop()];
                    stack.push(left !== right);
                    break;
                case ">":
                    [right, left] = [stack.pop(), stack.pop()];
                    stack.push(!left || right);
                    break;
            }
        }
        return stack[0];
    }

    function canMoveTo(currentMaze, pos, bits) {
        if (pos[0] < 0 || pos[0] > 35 || pos[1] < 0 || pos[1] > 35) return false;
        return evaluateFormula(MAZES[currentMaze][pos[0]][pos[1]], bits);
    }

    function getCurrentPath() {
        let current = computeStartPos();
        let goal = computeKeyPos(current);
        let isTrapped = current[0] === goal[0] && current[1] === goal[1];
        let hasKey = false;
        let shouldSubmit = false;
        let roff, coff, moveCount;
        for (let move of solverFields.moves.toUpperCase()) {
            shouldSubmit = false;
            if (move === "X") {
                let dr = Math.abs(current[0] - goal[0]);
                let dc = Math.abs(current[1] - goal[1]);
                if (dr > dc) [roff, coff] = [Math.sign(goal[0] - current[0]), 0];
                else if (dr < dc) [roff, coff] = [0, Math.sign(goal[1] - current[1])];
                else [roff, coff] = [Math.sign(goal[0] - current[0]), Math.sign(goal[1] - current[1])];
                moveCount = 1;
            } else {
                [roff, coff] = DIRECTIONS[move];
                moveCount = Math.ceil(manhattanDistance(current, goal) / 5);
            }
            if (isTrapped) moveCount = 1;
            current = [current[0] + roff * moveCount, current[1] + coff * moveCount];
            if ((!isTrapped && current[0] === goal[0] && current[1] === goal[1]) ||
                (isTrapped && manhattanDistance(current, goal) >= 10)) {
                goal = computeStartPos();
                hasKey = true;
                shouldSubmit = true;
            }
        }
        return [current, hasKey, shouldSubmit];
    }

    function bestMove() {
        let [current, hasKey, shouldSubmit] = getCurrentPath();
        let start = computeStartPos();
        let key = computeKeyPos(start);
        let isTrapped = start[0] === key[0] && start[1] === key[1];
        let goal = hasKey ? start : key;
        let moveCount = Math.ceil(manhattanDistance(current, goal) / 5);
        let bits = getHexBits();
        let valids = [];
        for (let [move, [roff, coff]] of Object.entries(DIRECTIONS)) {
            let possibleDest = [current[0] + roff * moveCount, current[1] + coff * moveCount];
            if (canMoveTo(
                computeInitialMazeNumber() ^ hasKey,
                possibleDest,
                bits
            )) valids.push({
                move,
                dist: isTrapped ? -manhattanDistance(possibleDest, start) : manhattanDistance(possibleDest, goal)
            });
        }
        return (
            (shouldSubmit ? "!" : "") +
            (valids.length ? valids.toSorted((a, b) => a.dist - b.dist)[0].move : "X")
        );
    }

    function stringifyPosition(pos) {
        return (pos[0].toString(36) + pos[1].toString(36)).toUpperCase();
    }

    function getResult() {
        if (!/^[UDLRX]*$/.test(solverFields.moves.toUpperCase())) return "Invalid moves";
        let best = bestMove();
        let start = computeStartPos();
        let key = computeKeyPos(start);
        let [pos] = getCurrentPath();
        let result;
        if (best.startsWith("!"))
            result = pos[0] === start[0] && pos[1] === start[1] ?
                "Press SUBMIT to solve" : "Press SUBMIT, then " + NAMES[best[1]];
        else result = "Press " + NAMES[best];
        return result +
            "\n(Start: " + stringifyPosition(start) +
            ", Key: " + stringifyPosition(key) +
            ", Current: " + stringifyPosition(pos) + ")";
    }

    registerSolver("Cerulean Mazes", setUpCeruleanMazesUI, [
        EDGEWORK_FIELD.BATTERIES,
        EDGEWORK_FIELD.PORTS,
        EDGEWORK_FIELD.PORT_PLATES,
        EDGEWORK_FIELD.SERIAL_NUMBER
    ]);
})();