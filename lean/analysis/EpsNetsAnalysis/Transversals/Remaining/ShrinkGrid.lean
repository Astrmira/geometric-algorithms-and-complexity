module

public import EpsNetsAnalysis.Transversals.Remaining.HardCells

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {d h : ℕ} {I J : Type} [Fintype I] [Fintype J]
  {x : I → Point d} {c : J → Point d} {ρ : J → ℝ} {t : ℝ}

def TinyCopy (x : I → Point d) (c : J → Point d) (ρ : J → ℝ) (t : ℝ) :=
  0 < t ∧ (∀ i k, |t*x i k| ≤ 1/8) ∧ (∀ j k, |t*c j k| ≤ 1/8) ∧
    (∀ j, t^2*ρ j ≤ 1/64)

theorem scale_down (x : I → Point d) (c : J → Point d) (ρ : J → ℝ) :
    ∃ t, TinyCopy x c ρ t := by
  let Z := (univ.image (fun z : I × Fin d => |x z.1 z.2|)) ∪
     (univ.image (fun z : J × Fin d => |c z.1 z.2|)) ∪ (univ.image ρ)
  obtain ⟨L,_,top⟩ := exists_max_image (insert 1 Z) id (insert_nonempty ..)
  have l : 1 ≤ L := top 1 (mem_insert_self ..)
  have h (u) (e : u ∈ Z) : u ≤ L := top _ (mem_insert_of_mem e)
  let b := 1/(8*L)
  have p : 0 < b := by unfold b; positivity
  have a (u : ℝ) (e : |u| ∈ Z) : |b*u| ≤ 1/8 := by
    rw [abs_mul,abs_of_pos p]
    exact (mul_le_mul_of_nonneg_left (h _ e) p.le).trans_eq (by unfold b;field_simp)
  refine ⟨b,p,fun i k => a _ (mem_union_left _ (mem_union_left _ (mem_image_of_mem _
    (mem_univ (i,k))))),fun j k => a _ (mem_union_left _ (mem_union_right _
      (mem_image_of_mem _ (mem_univ (j,k))))),?_⟩
  intro j
  have size : ρ j ≤ L^2 := (h _ (mem_union_right _ (mem_image_of_mem _ (mem_univ j)))).trans
    (by nlinarith)
  exact (mul_le_mul_of_nonneg_left size (sq_nonneg b)).trans_eq (by unfold b;field_simp;norm_num)

def place (t : ℝ) (w : Cube d h) (x : Point d) : Point d :=
  fun i => middle w i + t*x i

omit [Fintype I] [Fintype J] in
theorem deep_place (m : TinyCopy x c ρ t) (w : Cube d h) (i : I) :
    Deep w (place t w (x i)) := by
  intro k
  unfold place middle
  constructor <;> linarith [abs_le.mp (m.2.1 i k)]

omit [Fintype I] [Fintype J] in
theorem place_inj {W : Type} {q : W → Cube d h}
    (m : TinyCopy x c ρ t) (ix : Function.Injective x) (iq : Function.Injective q) :
    Function.Injective (fun z : W × I => place t (q z.1) (x z.2)) := by
  rintro ⟨u,i⟩ ⟨v,j⟩ e
  change place t (q u) (x i) = place t (q v) (x j) at e
  have r := deep_place m (q u) i
  rw [e] at r
  have z := iq (r.unique (deep_place m (q v) j).inside)
  subst v
  refine Prod.ext rfl (ix ?_)
  funext k
  exact mul_left_cancel₀ m.1.ne' (add_left_cancel (congrFun e k))

theorem place_dist (t : ℝ) (w : Cube d h) (x c : Point d) :
    sqdist (place t w x) (place t w c) = t^2*sqdist x c := by
  simp only [sqdist,place,add_sub_add_left_eq_sub,← mul_sub,mul_pow,mul_sum]

omit [Fintype I] [Fintype J] in
theorem only_local (m : TinyCopy x c ρ t) {w v : Cube d h} (i : I) (j : J)
    (a : sqdist (place t v (x i)) (place t w (c j)) < t^2*ρ j) :
    v = w ∧ sqdist (x i) (c j) < ρ j := by
  have b : Deep w (place t v (x i)) := by
    intro k
    have l : (place t v (x i) k-place t w (c j) k)^2 < 1/64 :=
      lt_of_le_of_lt (single_le_sum
        (f:=fun l => (place t v (x i) l - place t w (c j) l)^2)
        (fun _ _ => sq_nonneg _) (mem_univ k)) (a.trans_le (m.2.2.2 j))
    have g := abs_le.mp (m.2.2.1 j k)
    have z := abs_lt.mpr (show -(1/8:ℝ) < place t v (x i) k-place t w (c j) k ∧
        place t v (x i) k-place t w (c j) k < 1/8 by constructor <;> nlinarith)
    unfold place middle at *
    constructor <;> linarith [abs_lt.mp z]
  have e := (deep_place m v i).unique b.inside
  rw [e,place_dist] at a
  exact ⟨e,(mul_lt_mul_iff_right₀ (pow_pos m.1 _)).mp a⟩

end
end EpsNets3D.Transversals.GridEntropy
