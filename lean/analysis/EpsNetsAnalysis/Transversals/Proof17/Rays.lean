module

public import EpsNetsAnalysis.Transversals.Proof17.Strata

@[expose] public section
namespace EpsNets3D.Transversals.Records.Fan
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}

theorem line_value {V : Type} [AddCommGroup V] [Module ℝ V] [FiniteDimensional ℝ V]
    {W : Submodule ℝ V} {L : List (V →ₗ[ℝ] ℝ)} {l : V →ₗ[ℝ] ℝ}
    {x : V} (rw' : Reads L Set.univ W) (u : l ∈ L) (d : Module.finrank ℝ W = 1)
    (a : x ∈ W) (e : 0 < l x) (f : V → ℝ) (s : ∀ t : ℝ, 0 < t → ∀ y, f (t • y) = f y) :
    cells L (fun y => off W y * f y) = -(f x + f (-x)) := by
  have n : x ≠ 0 := fun q => by simp [q] at e
  have g : Submodule.span ℝ ({(⟨x,a⟩ : W)} : Set W) = ⊤ :=
    (finrank_eq_one_iff_of_ne_zero (⟨x,a⟩ : W) (fun eq => n (congrArg Subtype.val eq))).mp d
  let U := {z ∈ (W : Set V) | 0 < l z}
  let D := {z ∈ (W : Set V) | l z < 0}
  have eq : (fun y => off W y * f y) = f x • test U + f (-x) • test D := by
    funext y
    by_cases h : y ∈ W
    · obtain ⟨t,z⟩ := Submodule.mem_span_singleton.mp
        (show (⟨y,h⟩ : W) ∈ Submodule.span ℝ ({(⟨x,a⟩ : W)} : Set W) by rw [g];trivial)
      have q : t • x = y := congrArg Subtype.val z
      subst y
      rcases lt_trichotomy 0 t with p|p|p
      · have y0 := smul_ne_zero p.ne' n
        have r := mul_pos p e
        simp [test,off,U,D,flag,r,r.not_gt,y0,h,s t p]
      · simp [← p,off,test,flag,U,D]
      have y0 := smul_ne_zero p.ne n
      have r := mul_neg_of_neg_of_pos p e
      have z' : f (t • x) = f (-x) := by simpa using s (-t) (neg_pos.mpr p) (-x)
      simp [test,off,U,D,flag,r,r.not_gt,y0,h,z']
    simp [h,off,test,flag,U,D]
  have p : U.Nonempty := ⟨x,a,e⟩
  have q : D.Nonempty := ⟨-x,W.neg_mem a,by rw [map_neg];exact neg_neg_of_pos e⟩
  rw [eq,map_add,map_smul,map_smul]
  unfold U D
  rw [value L ((whole W).more l) (rw'.more u),value L ((whole W).less l) (rw'.less u),
    mass,mass,ite_eq_left p,ite_eq_left q,d,smul_eq_mul,smul_eq_mul]
  ring

omit [DecidableEq A] in
theorem top_scale (v : A → Space 3) (p : A) {t : ℝ} (h : 0 < t) (a : Score) :
    topAt v p (t • a) = topAt v p a := by
  ext
  simp [topAt,mul_lt_mul_iff_right₀ h]

theorem ray_count (g : General v univ) (m : 4 ≤ Fintype.card A) (b : Selector v)
    (T : Parts A 3) (f : ℕ → ℝ) :
    cells (signs v) (ray v T f) = -(f (high b T).card + f (low b T).card) := by
  let p := triple T 0
  have a : p ∈ T.val := (listing T 0).property
  let W := wall v p T.val
  have d : Module.finrank ℝ W = 1 := by
    have r := wall_dim g a (by rw [size_part];decide)
    rw [size_part] at r
    unfold W;omega
  have u : rim b T ∈ W :=
    wall_iff.mpr fun i t => sub_eq_zero.mpr ((on_base b t).trans (on_base b a).symm)
  obtain ⟨i,h⟩ := fourth_site m T
  obtain ⟨l,w,e⟩ : ∃ l ∈ signs v, 0 < l (rim b T) := by
    rcases lt_or_gt_of_ne (off_base g b h) with c|c
    · exact ⟨gapAt v i p,belongs ..,sub_pos.mpr ((on_base b a).symm ▸ c)⟩
    exact ⟨gapAt v p i,belongs ..,sub_pos.mpr ((on_base b a).symm ▸ c)⟩
  have hi : topAt v p (rim b T) = high b T := by simp [topAt,high,on_base b a]
  have lo : topAt v p (-rim b T) = low b T := by simp [topAt,low,on_base b a]
  exact (line_value (wall_read v p _) w d u e (fun x => f (topAt v p x).card)
    (fun t ht x => by rw [top_scale v p ht])).trans (by rw [hi,lo])

def three (v : A → Space 3) (k : ℕ) (T : Parts A 3) :=
  ray v T (fun i => flag (i+1=k) + flag (i+2=k))

theorem triangles (g : General v univ) (m : 4 ≤ Fintype.card A) (b : Selector v) (l : 1 ≤ k) :
    cells (signs v) (∑ T : Parts A 3, three v k T) =
    -(facets b id (k-1) + if k = 1 then 0 else facets b id (k-2)) := by
  rw [map_sum]
  by_cases h : k = 1
  · subst k
    rw [ite_eq_left rfl,add_zero,facets,← sum_neg_distrib]
    refine sum_congr rfl fun T _ => ?_
    rw [three,ray_count g m b,layer_count g,onLayer]
    simp [flag]
  rw [ite_eq_right h,facets,facets,← sum_add_distrib,← sum_neg_distrib]
  refine sum_congr rfl fun T _ => ?_
  rw [three,ray_count g m b,layer_count g,layer_count g,onLayer,onLayer]
  have z (i : ℕ) : i+1=k ↔ i=k-1 := by omega
  have z' (i : ℕ) : i+2=k ↔ i=k-2 := by omega
  simp only [z']
  simp only [z]
  ring

end
end EpsNets3D.Transversals.Records.Fan
