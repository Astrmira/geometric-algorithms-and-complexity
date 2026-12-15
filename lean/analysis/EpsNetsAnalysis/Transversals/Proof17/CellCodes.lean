module

public import EpsNetsAnalysis.Transversals.Proof17.Rows

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

def halfGate (j i : ℕ) := (gateX (2*j) i + gateX (2*j-1) i) * frac 1 2

def acode (j i : ℕ) := cn 1 - halfGate j i
def bcode (j i : ℕ) := halfGate (j+1) i
def pcost (D : ℕ) (p : ℕ × ℕ) := frac (40*p.2) ((40-p.1)*D)

def codeA (i D : ℕ) : List (ℕ × ℕ) → Piece
  | [] => cn 0
  | p::L => pcost D p *
    (direct 80 i * heightCode 40 (acode p.1 i) (bcode p.1 i) +
     cn 2 * areaCode (acode p.1 i) (bcode p.1 i)) + codeA i D L

def codeB (i D : ℕ) : List (ℕ × ℕ) → Piece
  | [] => cn 0
  | p::L => pcost D p *
    (cn 2 * direct 80 i * areaCode (acode p.1 i) (bcode p.1 i) -
      momentCode 40 p.1 (acode p.1 i) (bcode p.1 i)) + codeB i D L

def tailCode (t z a b : Piece) :=
  (t*z^2+z)*a+((t*z)^2+cn 2*t*z+cn 2)*b
def cCode := frac 32 5
def dCode := frac 38 5
def leadCode (i : ℕ) :=
  let z := direct 80 i
  let c := cCode
  z^3 * (c^3 * frac 1 4 * (cn 1+c*z) + c * frac 1 4 *
    (c*codeA i 10000 row0 + c^2 * codeB i 10000 row0)) +
    tailCode c z (codeA i 10001 row1) (codeB i 10001 row1)
def restCode (i : ℕ) := tailCode dCode (direct 80 i)
  (codeA i 10000 row2 - codeA i 10001 row1)
  (codeB i 10000 row2 - codeB i 10001 row1)

def polyExp (p : Piece) : ℕ → Piece
  | 0 => cn 0
  | m+1 => polyExp p m + p^m * frac 1 (m.factorial)

def hiCode (z : Piece) :=
  let u := frac 3 10 * z
  (polyExp u 9 + u^9 * frac 10 (Nat.factorial 9 * 9))^4
def loCode (z : Piece) := polyExp (dCode * z) 41

end
end EpsNets3D.Transversals.Records.Large
