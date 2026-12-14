module

public import EpsNetsAnalysis.RationalWitness
public import EpsNetsAnalysis.Transversals.Grid.Cost

@[expose] public section

namespace EpsNets3D.Transversals.Precision
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology BinaryGrid
variable {α ρ : Type} {b m n N d q k L : ℕ} {s t u x y : ℝ}


/-- 分子用绝对值计算位数，分母为正。无需约成最简分数。 -/
def Short (b : ℕ) (x : ℝ) := ∃ a : ℤ, ∃ c : ℕ,
  |a| < (2:ℤ)^b ∧ 0 < c ∧ c < 2^b ∧ x=(a:ℝ)/c

theorem short_of_bits (g : Bits m x) (h : 2*m < b) : Short b x := by
  obtain ⟨z,e,l⟩ := g.numerator
  exact ⟨z,2^m,e.trans_lt (pow_lt_pow_right₀ (by norm_num) h),by positivity,
    pow_lt_pow_right₀ (by norm_num) (by omega),by simpa using l⟩

def ShortPair (b : ℕ) (p : ℝ × ℝ) := Short b p.1 ∧ Short b p.2
def ShortTriple (b : ℕ) (p : ℝ × ℝ × ℝ) :=
  Short b p.1 ∧ Short b p.2.1 ∧ Short b p.2.2

structure Oval where
  a : ℝ
  b : ℝ
  h : ℝ
  v : ℝ
  ph : 0 < h
  pv : 0 < v

def Oval.test (Q : Oval) (p : ℝ × ℝ) :=
  ((p.1-Q.a)/Q.h)^2 + ((p.2-Q.b)/Q.v)^2 < 1

def ovalBits (b : ℕ) (Q : Oval) :=
  Short b Q.a ∧ Short b Q.b ∧ Short b Q.h ∧ Short b Q.v

def ballBits (b : ℕ) (Q : ContinuousBall3 ℝ) :=
  Short b Q.cx ∧ Short b Q.cy ∧ Short b Q.cz ∧ Short b Q.rSq

abbrev Fit (R : ρ → α → Prop) (cost : ρ → Prop) := fun Q : {a // cost a} => R Q.val

def scale (N b : ℕ) (t : ℝ) := min (N:ℝ) (t*(1+log (min t b)))

def HardAt (R : ρ → α → Prop) (data : α → Prop) (N : ℕ) (t u : ℝ) :=
  ∃ P : Finset α,P.card=N ∧ (∀ p ∈ P,data p) ∧
    ∀ S,StrongNetAtLeast R (1/t) P S → u ≤ (S.card:ℝ)

/-- 统一处理水平平移后的有理网格。剩余纵坐标的代价包含在截面宽度中。 -/
structure Table (R : ρ → α → Prop) (D : ℕ → α → Prop) (Q : ℕ → ρ → Prop)
    (d m : ℕ) where
  point : Label → ℝ → α
  test : Cell → ℝ → ρ
  read : α → ℝ
  X : Label → ℝ
  A : Cell → ℝ
  Y : Cell → Label → ℝ
  abscissa : ∀ r a,read (point r a) = X r+a
  test_iff : ∀ q r a z,R (test q a) (point r z) ↔ (X r+z-(A q+a))^2 < Y q r
  xbits : ∀ r,Bits m (X r)
  abits : ∀ q,Bits m (A q)
  ybits : ∀ q r,Bits m (Y q r)
  left : ∀ r ∈ labels d,∀ q ∈ cells d, hit d q r → (X r-A q)^2 < Y q r
  right : ∀ r ∈ labels d,∀ q ∈ cells d, ¬hit d q r → Y q r < (X r-A q)^2
  point_ok : ∀ r {b n : ℕ} {a : ℝ},Bits n a → 2*(m+n+1) < b → D b (point r a)
  test_ok : ∀ q {b n : ℕ} {a : ℝ},Bits n a → 2*(m+n+1) < b → Q b (test q a)

def length (d : ℕ) := 4096*8^d

end
end EpsNets3D.Transversals.Precision
