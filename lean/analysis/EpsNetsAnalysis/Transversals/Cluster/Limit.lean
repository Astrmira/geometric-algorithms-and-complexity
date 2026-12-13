module

public import EpsNetsAnalysis.Transversals.Cluster.Rational
public import EpsNetsAnalysis.Transversals.Hyperbolic.Plane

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

variable {P : Particle m → Site} {V : Disk m → Circle}

def ratio (m : ℕ) := 3 * (22*(m:ℝ)-1)/(28*m)

theorem simultaneous (m : ℕ) [NeZero m] :
    Fintype.card (Node m) = 82*m+1 ∧
    ∃ (x : Node m → Space 3) (f : Node m → ℝ × Space 3),
      Valid x ∧ Function.Injective x ∧ (∀ i,Rational (x i)) ∧
      Hyp.Configuration f ∧ Hyp.compare (Hyp.source _) f = Eucl x ∧
      opt (Eucl x) = 3 ∧ lp (Eucl x) = 28*(m:ℝ)/(22*m-1) ∧ gap (Eucl x) = ratio m := by
  obtain ⟨x,_,v,r,i,w,l⟩ := rational m
  obtain ⟨f,h,g⟩ := Hyp.transfer v i r
  refine ⟨count m,x,f,v,i,r,h,g,w,l,?_⟩
  rw [gap,w,l,div_div_eq_mul_div,Nat.cast_ofNat]
  rfl

theorem limit : Tendsto ratio atTop (𝓝 (33/14)) := by
  have l := (tendsto_natCast_atTop_atTop (R:=ℝ)).const_div_atTop (3/28)
  have h := (tendsto_const_nhds (x:=(33/14:ℝ))).sub l
  rw [sub_zero] at h
  apply h.congr'
  filter_upwards [eventually_gt_atTop 0] with m e
  have : (0:ℝ) < m := by exact_mod_cast e
  unfold ratio
  field_simp
  ring

theorem bound (a : x < 33/14) :
    ∃ (m : ℕ) (u : Node m → Space 3),
      Valid u ∧ Function.Injective u ∧ (∀ i,Rational (u i)) ∧
      x < gap (Eucl u) ∧ gap (Eucl u) ∈ Hyp.qgaps 3 := by
  obtain ⟨m,h,g⟩ := ((limit.eventually (lt_mem_nhds a)).and (eventually_gt_atTop 0)).exists
  have : NeZero m := ⟨g.ne'⟩
  obtain ⟨_,u,f,t,b,r,z,l,_,_,k⟩ := simultaneous m
  exact ⟨m,u,t,b,r,(by rw [k];exact h),⟨_,inferInstance,inferInstance,f,z,by rw [l]⟩⟩

end
end EpsNets3D.Transversals.Cluster
