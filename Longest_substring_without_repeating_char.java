
/*
package JavaScript;

public class Longest_substring_without_repeating_char {
    public static void main(String[] args) {
        String str = "abcabcbb";
        int maxLength = 0;
        String longestSubstring = "";
        for(int i =0; i < str.length(); i++){
            String current = "";
            for(int j=i; j < str.length(); j++){
                char ch = str.charAt(j);
                if(current.indexOf(ch) != -1){
                    break;
                }
                current += ch;
                if(current.length() > maxLength){
                    maxLength = current.length();
                    longestSubstring = current;
                }
            }
        }
        System.out.println("Longest substring without repeating characters: " + longestSubstring);
        System.out.println("Length: " + maxLength);
    }
    
}

*/

static String longestUnique(String s){
    Map <Character, Integer> last = new HashMap<>();
    int left = 0, start = 0, best =0;
    for(int right = 0; right < s.length(); right++){
        char ch = s.charAt(right);
        if(last.constainsKey(ch)) left = Math.max(left, last.get(ch) +1);
        last.put(ch, right);
        if(right - left + 1 > best){
            best = right - left + 1;
            start = left;
        }
    }
    return s.substring(start, start + best);
}
System.out.println(longestUnique("abcabcbb"));
System.out.println(longestUnique("bbbbb"));