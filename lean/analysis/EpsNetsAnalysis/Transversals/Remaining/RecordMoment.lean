module

public import EpsNetsAnalysis.Transversals.Remaining.RecordGate

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

def height (n : ℕ) (a b : ℝ) := n*(a+b-1)
def area (a b : ℝ) := (a^2+1-b^2)/2
def moment (n j : ℕ) (a b : ℝ) :=
  (((j:ℝ)-1)*a^2/2+a^3/3+((j:ℝ)+1)*(1-b^2)/2-(1-b^3)/3)/n

def heightCode (n : ℕ) (a b : Piece) := cn n * (a+b-cn 1)
def areaCode (a b : Piece) := (a^2+cn 1-b^2) * frac 1 2
def momentCode (n j : ℕ) (a b : Piece) :=
  ((cn j-cn 1)*a^2*frac 1 2+a^3*frac 1 3+
   (cn j+cn 1)*(cn 1-b^2)*frac 1 2-(cn 1-b^3)*frac 1 3)*frac 1 n

@[simp] theorem height_val (n : ℕ) (a b : Piece) (x : ℝ) :
    (heightCode n a b).val x = height n (a.val x) (b.val x) := by
  simp [heightCode,height]

@[simp] theorem area_val (a b : Piece) (x : ℝ) :
    (areaCode a b).val x = area (a.val x) (b.val x) := by
  simp [areaCode,area];ring

@[simp] theorem moment_val (n j : ℕ) (a b : Piece) (x : ℝ) :
    (momentCode n j a b).val x = moment n j (a.val x) (b.val x) := by
  simp [momentCode,moment];ring

def atom (t n j : ℕ) (z a b : ℝ) :=
  (t:ℝ)/12 * (1-z)^(t-2) *
    (z*(1-z)*height n a b + (((t:ℝ)-1)*2*z+2*(1-z))*area a b -
      ((t:ℝ)-1)*moment n j a b)
def atomCode (t n j : ℕ) (z w a b : Piece) :=
  frac t 12 * w^(t-2) *
    (z*w*heightCode n a b + ((cn t-cn 1)*cn 2*z+cn 2*w)*areaCode a b -
      (cn t-cn 1)*momentCode n j a b)

theorem atom_val (t n j : ℕ) (z w a b : Piece) (x : ℝ) (e : w.val x = 1-z.val x) :
    (atomCode t n j z w a b).val x = atom t n j (z.val x) (a.val x) (b.val x) := by
  simp [atomCode,atom,e]

end
end EpsNets3D.Transversals.Records
