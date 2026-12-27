# Universal mod-three basin-count certificate for actual odd defect transport

Companion to the archived C4 defect-token transport and sink-triple N18 proof (including its terminal-basin section). Root observation, independently checked by C4.

## 8. Mechanical universal mod-three basin-count test (root observation)

For a particular given odd word, divisibility of its actual basin defect counts in §7 is checked by direct physical row counts. The root adds a stronger universal test for the entire actual affine odd chart. Let B be a basin of physical ROW IDs and m_{B,v} its actual incidence count of material v. Because every row is odd, in ordinary integer arithmetic

    delta(B) = (sum_v m_{B,v} y_v - |B|)/2.

Therefore its residue modulo THREE is a linear expression in actual material bits over GF3 (inverse of 2 exists). Write the exact GF2 affine chart with basis variable t, y_v=c_v XOR f_v(t). As a 0/1 element of GF3 this equals

    y_v = (1 - (-1)^c_v chi_{f_v}(t))/2,
    chi_f(t)=(-1)^{f(t)}.

Substitute into the preceding linear formula using GF3 coefficient arithmetic, and group all physical material incidence coefficients by their exact homogeneous signature f_v, with f=0 added to the constant. This gives an exact sparse character representation over GF3. Distinct characters on GF2^d are linearly independent over GF3: their inner products over every binary t vanish when different (pair t with a vector toggling their nonzero difference), and equal 2^d for identical, which is nonzero in GF3. Thus delta(B) is identically zero modulo three on EVERY odd word in the actual chart iff each nonconstant grouped coefficient and the constant coefficient vanish mod3. This does not require enumerating 2^d t values; exact Gaussian signatures, physical incidence counts and modular grouping suffice in polynomial time. Applied separately to every verified unique-terminal basin of §7, this certifies the divisibility condition for ALL actual initial odd words (and transports/annihilations preserve the residue). No general guarantee the coefficient tests pass or such a network exists. This additional all-word certificate is due to the root; it is about the true actual odd chart, not a guessed probability law.
