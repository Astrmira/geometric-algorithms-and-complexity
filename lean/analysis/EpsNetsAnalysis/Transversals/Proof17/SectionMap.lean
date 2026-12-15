module

public import EpsNetsAnalysis.Transversals.Proof17.Anchors

@[expose] public section
namespace EpsNets3D.Transversals.Records.Peel
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Module
variable {A E : Type} [DecidableEq A] [NormedAddCommGroup E] [NormedSpace ℝ E]
  [FiniteDimensional ℝ E] {S T U Q : Finset A} {p i j : A} {d k m : ℕ}
  {w : A → E} {f : E →ₗ[ℝ] ℝ} {x : E}

variable {u a : E →ₗ[ℝ] ℝ} {y : E}
omit [DecidableEq A] [FiniteDimensional ℝ E]

def sectionMap (e : u y = 1) : E →ₗ[ℝ] LinearMap.ker u :=
  (LinearMap.id - (u.smulRight y)).codRestrict _ (fun z => by
    simp [LinearMap.mem_ker,e])

theorem onto (e : u y = 1) : Function.Surjective (sectionMap e) := by
  intro x
  exact ⟨x.val,Subtype.ext (by change x.val - u x.val • y = x.val;rw [LinearMap.mem_ker.mp x.property,zero_smul,sub_zero])⟩

theorem vanishes (e : u y = 1) : sectionMap e y = 0 :=
  Subtype.ext (by change y - u y • y = 0;rw [e,one_smul,sub_self])

theorem dimension [FiniteDimensional ℝ E] (e : u y = 1) :
    finrank ℝ (LinearMap.ker u) + 1 = finrank ℝ E := by
  have s : Function.Surjective u := fun r => ⟨r • y, by simp [e]⟩
  have h := u.finrank_range_add_finrank_ker
  rw [LinearMap.range_eq_top.mpr s,finrank_top,finrank_self,add_comm] at h
  exact h

def imageAt (w : A → E) (e : u y = 1) (a : E →ₗ[ℝ] ℝ) (i : A) : LinearMap.ker u :=
  (a (w i))⁻¹ • sectionMap e (w i)

theorem evaluate (e : u y = 1) (a : E →ₗ[ℝ] ℝ) (d : f y = 0) (i : A) :
    (f.domRestrict _) (imageAt w e a i) = (a (w i))⁻¹ * f (w i) := by
  change f ((a (w i))⁻¹ • (w i - u (w i) • y)) = _
  simp [d]

theorem project [FiniteDimensional ℝ E] (g : Chart (d+1) w S) (m : p ∈ S) (k : a (w p)=0) (n : U ⊆ S)
    (v : p ∉ U) (r : ∀ i ∈ U, 0 < a (w i)) :
    Nonempty (Chart d (imageAt w (g.unit p m) a) U) := by
  have e := g.unit p m
  refine ⟨⟨?_,a.domRestrict _,fun i h => ?_,fun Q l u f => ?_⟩⟩
  · have := dimension e
    rw [g.rank] at this
    omega
  · rw [evaluate _ _ k,inv_mul_cancel₀ (r i h).ne']
  · have b : p ∉ Q := mt (fun y => l y) v
    obtain ⟨t,x⟩ := g.assigns (insert p Q) (insert_subset m (l.trans n))
      ((card_insert_le ..).trans (by omega)) (fun j => if j=p then 0 else a (w j)*f j)
    have z : t (w p) = 0 := by simpa using x p (mem_insert_self ..)
    refine ⟨t.domRestrict _, fun i h => ?_⟩
    rw [evaluate _ _ z,x i (mem_insert_of_mem h),ite_eq_right (show i ≠ p from fun t => b (t ▸ h)),
      inv_mul_cancel_left₀ (r i (l h)).ne']

end
end EpsNets3D.Transversals.Records.Peel
