module

public import EpsNetsAnalysis.Transversals.Navigation.Packing

@[expose] public section

namespace EpsNets3D.Transversals.Moment
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I J : Type} [Fintype I] {R : I → J → Prop}
  {w : I → ℝ} {Y : I → I → ℝ} {a b p q x y : ℝ} {m k : ℕ}

/-- 完整二阶 Sherali–Adams。保留每个变量和每条覆盖约束。 -/
structure SA (R : I → J → Prop) (w : I → ℝ) (Y : I → I → ℝ) : Prop extends Feasible R w where
  diag : ∀ i, Y i i = w i
  symm : ∀ i j, Y i j = Y j i
  pos : ∀ i j, 0 ≤ Y i j
  cap : ∀ i j, Y i j ≤ w i
  lower : ∀ i j, w i+w j ≤ 1+Y i j
  inc : ∀ i j, w i ≤ load R (Y i) j
  exc : ∀ i j, 1-w i ≤ load R (fun l => w l-Y i l) j

def lin (w z : I → ℝ) := ∑ i, w i*z i
def quad (Y : I → I → ℝ) (z : I → ℝ) := ∑ i, z i * ∑ j,Y i j*z j
def PSD (w : I → ℝ) (Y : I → I → ℝ) := ∀ z, (lin w z)^2 ≤ quad Y z
def MatrixPSD (w : I → ℝ) (Y : I → I → ℝ) :=
  ∀ (u : ℝ) z, 0 ≤ u^2+2*u*lin w z + quad Y z

theorem psd_iff : PSD w Y ↔ MatrixPSD w Y := by
  constructor
  · intro h u z
    nlinarith [h z,sq_nonneg (u+lin w z)]
  intro h z
  linarith [h (-lin w z) z]

def sa (R : I → J → Prop) :=
  sInf {b : ℝ | ∃ w Y, SA R w Y ∧ (∑ i,w i) = b}

def sdp (R : I → J → Prop) :=
  sInf {b : ℝ | ∃ w Y, SA R w Y ∧ PSD w Y ∧ (∑ i,w i) = b}

theorem values (f : SA R w Y) (g : PSD w Y) (c : (∑ i, w i) = b)
    {v : I → ℝ} {Z : I → I → ℝ} (u : SA R v Z) (t : (∑ i,v i) = a)
    (l : ∀ w Y, SA R w Y → a ≤ ∑ i,w i)
    (h : ∀ w Y, SA R w Y → PSD w Y → b ≤ ∑ i,w i) :
    sa R = a ∧ sdp R = b := by
  have e : a ∈ {z : ℝ | ∃ w Y, SA R w Y ∧ (∑ i,w i) = z} := ⟨v,Z,u,t⟩
  have d : b ∈ {z : ℝ | ∃ w Y, SA R w Y ∧ PSD w Y ∧ (∑ i,w i) = z} := ⟨w,Y,f,g,c⟩
  have i : ∀ z ∈ {z : ℝ | ∃ w Y, SA R w Y ∧ (∑ i,w i) = z}, a ≤ z := by
    rintro _ ⟨_,_,r,rfl⟩;exact l _ _ r
  have j : ∀ z ∈ {z : ℝ | ∃ w Y, SA R w Y ∧ PSD w Y ∧ (∑ i,w i) = z}, b ≤ z := by
    rintro _ ⟨_,_,r,p,rfl⟩;exact h _ _ r p
  exact ⟨le_antisymm (csInf_le ⟨_,i⟩ e) (le_csInf ⟨_,e⟩ i),
    le_antisymm (csInf_le ⟨_,j⟩ d) (le_csInf ⟨_,d⟩ j)⟩

theorem identical (f : SA R w Y) (g : PSD w Y) (c : (∑ i, w i) = b)
    (l : ∀ w Y, SA R w Y → b ≤ ∑ i,w i) : sa R = b ∧ sdp R = b :=
  values f g c f c l (fun _ _ e _ => l _ _ e)

end
end EpsNets3D.Transversals.Moment
