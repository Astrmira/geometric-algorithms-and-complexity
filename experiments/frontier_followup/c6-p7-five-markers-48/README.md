# p=7: five middle labels, one missing trace

This is a different layout from the four-marker Klein example. On 19
sites, including both full endpoint columns and middle labels 1,…,5,
48/49 requested affine traces have strict balls. This includes six full
slopes, four complete triple matchings and six of seven pairs on the
fifth matching. All fourteen unmarked pairs work. It is not a complete
five-marker construction.

Read cert.txt as 19 XYZ rows: seven sites each in columns 0 and 2
with labels 0,…,6, followed by five sites in column 1 with labels 1,…,5.
For each of 48 rows c j d X Y Z r the query is y=c+jx, center (X,Y,Z)/d
and squared radius r/d². The last row records the missing c,j=5,3 and
four triples a,b,h with a selected and b unselected (zero-based site
indices). Multiply the necessary strict center inequalities
2 w·(P_b−P_a)<||P_b||²−||P_a||² by positive h and sum. The left
side vanishes and the right side is negative, proving that changing
centers on this fixed layout cannot restore the missing query.

Run python3 check.py with no dependencies.
