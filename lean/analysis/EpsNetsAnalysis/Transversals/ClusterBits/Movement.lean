module

public import EpsNetsAnalysis.Transversals.ClusterBits.Constants

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

variable {p q : Particle m} {D F : Disk m} {R : Node m → Node m → Prop}

open Filter Topology
variable {w v : Site} {G H : Circle} {s t' δ : ℝ}


abbrev Triple := ℝ × ℝ × ℝ

def shift (i : Label) (x : ℝ) : Site :=
  ⟨(seed i).x+x*(tangentDir i).x,(seed i).y+x*(tangentDir i).y⟩

def translate (G : Circle) (v : Site) (x τ : ℝ) : Circle :=
  ⟨G.A,G.B-2*G.A*x*v.x,G.C-2*G.A*x*v.y,
   G.E-x*(G.B*v.x+G.C*v.y)+G.A*(x^2-τ^2/2)*(v.x^2+v.y^2)⟩

def pert (r : Row) (y τ : ℝ) :=
  if r=ordinary then form r else translate (form r) (tangentDir (data r).pivot) y τ

def centerAt (s δ : ℝ) (i : Label) (x : ℝ) := pole (primal s δ (shift i x))
def targetAt (s δ : ℝ) (r : Row) (x τ : ℝ) := image s δ (pert r x τ)
def denAt (δ : ℝ) (r : Row) (x τ : ℝ) :=
  (pert r x τ).A-δ*(pert r x τ).E

def ratioAt (s δ : ℝ) (i : Label) (r : Row) (z : Triple) :=
  δ/(denAt δ r z.2.1 z.2.2)/‖primal s δ (shift i z.1)‖^2

def tiltAt (i : Label) (r : Row) :=
  (form r).A * ((tangentDir i).x^2+(tangentDir i).y^2)/2

theorem shift_zero (i : Label) : shift i 0 = seed i := by simp [shift]
theorem pert_zero (r : Row) : pert r 0 0 = form r := by simp [pert,translate]

theorem eq_pert (D : Disk m) (y : ℝ) (g : ∀ e a,D=.inl (e,a) → y=t'*a.val) :
    pert (idx D) y t' = test t' D := by
  rcases D with ⟨e,a⟩|u
  · rw [g e a rfl,pert,idx,ite_eq_right (regular _)]
    rfl
  rw [pert,idx,ite_eq_left rfl,test]

theorem cont_vec {X : Type} [TopologicalSpace X] {u v w : X → ℝ} {z : X}
    (x : ContinuousAt u z) (y : ContinuousAt v z) (a : ContinuousAt w z) :
    ContinuousAt (fun t => vec (u t) (v t) (w t)) z := by
  have h : ContinuousAt (fun t => (![u t,v t,w t] : Fin 3 → ℝ)) z := by
    apply continuousAt_pi.mpr
    intro i
    fin_cases i <;> assumption
  exact (PiLp.continuous_toLp 2 _).continuousAt.comp h

variable {f g : Triple → ℝ}

theorem cont_shift (k : ContinuousAt f 0) (s δ : ℝ) (i : Label) :
    ContinuousAt (fun z => primal s δ (shift i (f z))) 0 := by
  unfold primal shift
  dsimp only
  apply cont_vec <;> fun_prop

theorem Good.core (e : Good s δ) (i : Label) (k : ContinuousAt f 0) :
    ContinuousAt (fun z => centerAt s δ i (f z)) 0 := by
  have q := cont_shift k s δ i
  exact ((q.norm.pow 2).inv₀
    (pow_ne_zero 2 (norm_ne_zero_iff.mpr (primal_ne _ e.pos.le _)))).smul q

theorem cont_den (δ : ℝ) (r : Row) (k : ContinuousAt f 0) (l : ContinuousAt g 0) :
    ContinuousAt (fun z => denAt δ r (f z) (g z)) 0 := by
  by_cases h : r=ordinary <;> simp [denAt,pert,h,translate] <;> fun_prop

theorem Good.target (e : Good s δ) (r : Row)
    (k : ContinuousAt f 0) (l : ContinuousAt g 0) (u : f 0=0) (v : g 0=0) :
    ContinuousAt (fun z => targetAt s δ r (f z) (g z)) 0 := by
  have h : 0 < denAt δ r (f 0) (g 0) := by rw [u,v,denAt,pert_zero];exact e.den _
  have t := e.width
  have q : ContinuousAt (fun z => 2*s * denAt δ r (f z) (g z)) 0 :=
    continuousAt_const.mul (cont_den δ r k l)
  refine (q.inv₀ (mul_pos (by positivity) h).ne').smul ?_
  change ContinuousAt (fun z => raw s (pert r (f z) (g z))) 0
  by_cases a : r=ordinary <;> simp only [raw,pert,a,↓reduceIte,translate] <;>
    apply cont_vec <;> fun_prop

end
end EpsNets3D.Transversals.Cluster
