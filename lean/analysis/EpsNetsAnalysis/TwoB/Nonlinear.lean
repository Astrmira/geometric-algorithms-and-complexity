module

public import EpsNetsAnalysis.TwoB.Instances

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


variable {lo hi ε : ℝ} {r n : ℕ}

/-- 几何传递只需给定任意能包含这些迹的范围族。 -/
theorem Obstruction.transfer {Y A : Type} (T : Obstruction r n) (F : A → Y → Prop)
    (p : T.X → Y) (inj : Function.Injective p) (e : T.V → A)
    (ok : ∀ x i, F (e i) (p x) ↔ (T.Q x).2 < (T.C i).eval (T.Q x).1)
    (hp : 0 < ε) (h : ε * n < r/4) :
    ∃ P : Finset Y, P.Nonempty ∧ P.card ≤ n ∧
       ∀ N, StrongNet F ε P N → n < 100000 * N.card := by
  refine ⟨T.R.image p,T.ne.image _,by rw [card_image_of_injective _ inj]; exact T.size,?_⟩
  intro N net
  obtain ⟨S,s,rfl⟩ := subset_image_iff.mp net.1
  rw [card_image_of_injective _ inj]
  by_contra! small
  obtain ⟨i,B,b,g,inB,outS⟩ := T.hard S s small
  have incl : B.image p ⊆ (T.R.image p).filter (F (e i)) := by
    intro z hz
    obtain ⟨x,hx,rfl⟩ := mem_image.mp hz
    exact mem_filter.mpr ⟨mem_image_of_mem p (b hx), (ok _ _).mpr (inB _ hx)⟩
  have big := card_le_card incl
  rw [card_image_of_injective _ inj] at big
  have heavy : ε*((T.R.image p).card : ℝ) <
      (((T.R.image p).filter (F (e i))).card : ℝ) := by
    rw [card_image_of_injective _ inj]
    have a : ε*T.R.card ≤ ε*n :=
      mul_le_mul_of_nonneg_left (by exact_mod_cast T.size) hp.le
    have b' : (r : ℝ) ≤ 4*((T.R.image p).filter (F (e i))).card := by
      exact_mod_cast (g.trans (Nat.mul_le_mul_left 4 big))
    linarith
  obtain ⟨z,hz,hz'⟩ := net.2 _ heavy
  obtain ⟨x,hx,rfl⟩ := mem_image.mp hz
  exact (outS _ hx).not_gt ((ok _ _).mp hz')

theorem Obstruction.bucket (T : Obstruction r n) (hl : 0 < lo) (hh : lo < hi)
    (hp : 0 < ε) (h : ε*n < r/4) :
    ∃ P : Finset (ℝ × ℝ), P.Nonempty ∧ P.card ≤ n ∧
       ∀ N, StrongNet (inside (lo:=lo) (hi:=hi)) ε P N → n < 100000 * N.card := by
  obtain ⟨p,e,inj,ok⟩ := table_to_bucket hl hh T.Q T.inj T.C
  exact T.transfer _ p inj e ok hp h

/-- 任意预定的正宽轴比桶、线性常数和小阈值上界。
    即使只要求命中共含原点的严格重开椭圆，也有反例。 -/
theorem no_linear_strong_net (hl : 0 < lo) (hh : lo < hi)
    (C ε₀ : ℝ) (hε : 0 < ε₀) :
    ∃ (ε : ℝ) (P : Finset (ℝ × ℝ)), 0 < ε ∧ ε < ε₀ ∧ ε < 1 ∧ P.Nonempty ∧
      ∀ N, StrongNet (inside (lo:=lo) (hi:=hi)) ε P N → C < ε * N.card := by
  let a := min (ε₀/2) (1/8)
  have ha : 0 < a := by unfold a; positivity
  have a1 : a < ε₀ := (min_le_left _ _).trans_lt (by linarith)
  have a2 : a ≤ 1/8 := min_le_right _ _
  obtain ⟨r,hr⟩ := exists_nat_gt (max (24000:ℝ) (100000*C/a))
  obtain ⟨u,v⟩ := max_lt_iff.mp hr
  have lb : 24000 < r := by exact_mod_cast u
  obtain ⟨n,rn,⟨T⟩⟩ := hard_exists r lb.le
  have rp : (0:ℝ) < r := by linarith
  have c : (r:ℝ) ≤ n := by exact_mod_cast rn
  have np := rp.trans_le c
  let b := a*r/n
  have bp : 0 < b := div_pos (mul_pos ha rp) np
  have bu : b ≤ a := (div_le_iff₀ np).mpr (mul_le_mul_of_nonneg_left c ha.le)
  have eq : b*n = a*r := div_mul_cancel₀ _ np.ne'
  have thresh : b*n < r/4 := by nlinarith
  obtain ⟨P,ne,_,g⟩ := T.bucket hl hh bp thresh
  refine ⟨b,P,bp,bu.trans_lt a1,by linarith,ne,fun N net => ?_⟩
  have j : (n:ℝ) < 100000 * N.card := by exact_mod_cast g N net
  linarith [mul_lt_mul_of_pos_left j bp,(div_lt_iff₀ ha).mp v]


end
end EpsNets3D.TwoB
