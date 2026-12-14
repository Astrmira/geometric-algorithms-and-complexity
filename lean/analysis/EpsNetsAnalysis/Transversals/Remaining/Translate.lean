module

public import EpsNetsAnalysis.Transversals.Remaining.Shapes

@[expose] public section
namespace EpsNets3D.Transversals.Ratios
open Finset
open scoped Classical
noncomputable section

variable {Q : Type} [Fintype Q] {S : Finset ℝ} {P : Finset Site} {D : Q → E}

def opened {S : Finset ℝ} (A : {C : E // aspect C ∈ S}) (p : Site) := A.val.contains p

def slide (t : ℝ) (p : Site) : Site := (p.1+t,p.2)

def move (t : ℝ) (A : E) : E := {A with cx := A.cx+t}

theorem slide_inj (t : ℝ) : Function.Injective (slide t) := by
  rintro ⟨_,_⟩ ⟨_,_⟩
  simp [slide]

theorem match_move (t : ℝ) (A : E) (p : Site) :
    (move t A).contains (slide t p) ↔ A.contains p := by
  simp [ContinuousAxisEllipse2.contains,move,slide]

-- 平移副本时，同时覆盖所有点和有限查询族的圆心横坐标。
structure Bounded (P : Finset Site) (D : Q → E) (M : ℝ) : Prop where
  nonneg : 0 ≤ M
  points : ∀ p ∈ P, |p.1| ≤ M
  centres : ∀ q, |(D q).cx| ≤ M

theorem enclosure (P : Finset Site) (D : Q → E) : ∃ M, Bounded P D M := by
  let a := ∑ p ∈ P, |p.1|
  let b := ∑ q, |(D q).cx|
  have ap : 0 ≤ a := sum_nonneg fun _ _ => abs_nonneg _
  have bp : 0 ≤ b := sum_nonneg fun _ _ => abs_nonneg _
  refine ⟨a+b,add_nonneg ap bp,?_,?_⟩
  · exact fun p m => (single_le_sum (f:=fun p : Site => |p.1|)
      (fun _ _ => abs_nonneg _) m).trans (le_add_of_nonneg_right bp)
  · exact fun q => (single_le_sum (f:=fun q => |(D q).cx|)
      (fun _ _ => abs_nonneg _) (mem_univ q)).trans (le_add_of_nonneg_left ap)

def deltaX (M : ℝ) (i : ℕ) := i*(2*M+2)

variable {M : ℝ}

omit [Fintype Q] in
theorem separated_x (h : Bounded P D M) {i j : ℕ} (ij : i < j) {x y : ℝ}
    (u : |x| ≤ M) (v : |y| ≤ M) :
    x+deltaX M i+1 < y+deltaX M j := by
  have e : (i:ℝ)+1 ≤ j := by exact_mod_cast (show i+1 ≤ j from ij)
  have a := mul_le_mul_of_nonneg_right e (show 0 ≤ 2*M+2 by linarith [h.nonneg])
  unfold deltaX
  linarith [(abs_le.mp u).2,(abs_le.mp v).1]

omit [Fintype Q] in
theorem separate_sites (h : Bounded P D M) {i j : ℕ} (ij : i ≠ j) {U V : Finset Site}
    (u : U ⊆ P) (v : V ⊆ P) :
    Disjoint (U.image (slide (deltaX M i))) (V.image (slide (deltaX M j))) := by
  rw [disjoint_left]
  intro x a b
  obtain ⟨p,m,rfl⟩ := mem_image.mp a
  obtain ⟨z,n,e⟩ := mem_image.mp b
  have c : z.1+deltaX M j = p.1+deltaX M i := congrArg Prod.fst e
  rcases lt_or_gt_of_ne ij with t|t
  · linarith [separated_x h t (h.points p (u m)) (h.points z (v n))]
  · linarith [separated_x h t (h.points z (v n)) (h.points p (u m))]

omit [Fintype Q] in
theorem unique_copy (h : Bounded P D M) (unit : ∀ q, (D q).al = 1 ∧ (D q).rSq = 1)
    {i j : ℕ} (q : Q) (p : Site) (m : p ∈ P)
    (hit : (move (deltaX M i) (D q)).contains (slide (deltaX M j) p)) : i = j := by
  let x := p.1+deltaX M j-((D q).cx+deltaX M i)
  change (D q).al * (x*x) + (D q).bt * ((p.2-(D q).cy)*(p.2-(D q).cy)) < (D q).rSq at hit
  rw [(unit q).1,(unit q).2,one_mul] at hit
  have z := mul_nonneg (D q).bt_pos.le (mul_self_nonneg (p.2-(D q).cy))
  have t : x*x < 1 := by linarith
  rcases lt_trichotomy i j with l|l|l
  · have a : 1 < x := by unfold x; linarith [separated_x h l (h.centres q) (h.points p m)]
    nlinarith
  · exact l
  · have a : x < -1 := by unfold x; linarith [separated_x h l (h.points p m) (h.centres q)]
    nlinarith

end
end EpsNets3D.Transversals.Ratios
