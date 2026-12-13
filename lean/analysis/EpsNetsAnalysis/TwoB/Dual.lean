module

public import EpsNetsAnalysis.TwoB.DualTable
public import EpsNetsAnalysis.TwoB.Quantitative

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


variable {lo hi ε : ℝ}

/-- (行, 列) 交换后，取满行长度 s，而原列长为 2^s。 -/
theorem dual_large (hl : 0 < lo) (hh : lo < hi) (hp : 0 < ε)
    {s : ℕ} (hs : 24000 ≤ s) (a : (ack (2^s+3) 3 : ℝ) < 1/ε) :
    ∃ A : Finset (Bucket lo hi), A.Nonempty ∧
      ∀ N, DualNetStrict inside ε A N → (s:ℝ) < 800000 * ε * N.card := by
  let w := 4*s*s - 1
  have w0 : 24000 ≤ 4*s*s := by nlinarith
  have hw : Fintype.card (Fin (w+1)) = 4*s*s := by
    rw [Fintype.card_fin]
    unfold w
    omega
  obtain ⟨L,l,κ,η,G,h,H⟩ := schedule_exists w
  obtain ⟨D,c,p,⟨T⟩⟩ := recursive_cubics (2^s) w (show 0 < s by omega)
    _ (Fintype.card_fin _) _ _ _ _ _ h H
  have eq : Fintype.card D.Item = Fintype.card D.Port * (w+1) := by
    rw [Fintype.card_congr D.owner,Fintype.card_prod,Fintype.card_fin]
  have hn : 24000 ≤ Fintype.card D.Item := by
    rw [eq]
    have t : 0 < Fintype.card D.Port := by have := c.two; omega
    exact le_trans (by unfold w; omega) (Nat.le_mul_of_pos_left _ t)
  have rs : 2 ≤ 2^s := by have := nat_le_two_pow s; omega
  have u : 8*Fintype.card D.Item ≤ ack (2^s+3) 3 := by
    rw [eq]
    exact dual_count (by omega) (by unfold w; omega) p
  obtain ⟨R,ne,sample⟩ := (c.dual_dense hw).sample (by omega) hn
  let n : ℝ := Fintype.card D.Item
  have np : 0 < n := by unfold n; exact_mod_cast (show 0 < Fintype.card D.Item by omega)
  have sp : (1:ℝ) ≤ s := by exact_mod_cast (show 1 ≤ s by omega)
  have d : ε*n < s/8 := by
    have u' : 8*n ≤ (ack (2^s+3) 3 : ℝ) := by unfold n; exact_mod_cast u
    have t := (lt_div_iff₀ hp).mp (u'.trans_lt a)
    linarith only [t,sp]
  obtain ⟨k,hk,b,z⟩ := fit_scale (mul_pos hp np) (show 0 < (s:ℝ)/8 by linarith)
  have g : ε * ((k*Fintype.card D.Item : ℕ) : ℝ) < s/4 := by
    push_cast
    unfold n at d z
    linarith
  obtain ⟨P,F,_,inj,rel⟩ := T.replicate h H c rs hl hh k
  obtain ⟨A,ne',f⟩ := dual_transfer hk R ne sample P F inj rel hp g
  refine ⟨A,ne',fun N net => ?_⟩
  have m : (k:ℝ)*n < 100000*N.card := by unfold n; exact_mod_cast (f N net)
  linarith only [b,mul_lt_mul_of_pos_left m hp]

theorem dual_small (hl : 0 < lo) (hh : lo < hi) (hp : 0 < ε) (hu : ε < 1) :
    ∃ A : Finset (Bucket lo hi), A.Nonempty ∧
      ∀ N, DualNetStrict inside ε A N → 1/4 ≤ ε*N.card := by
  obtain ⟨k,hk,b,z⟩ := fit_small hp hu
  let _ : Nonempty (Fin k) := ⟨⟨0,hk⟩⟩
  obtain ⟨p,f,_,inj,eq⟩ := singleton_design hl hh k
  let A := univ.image f
  have c : A.card = k := by
    unfold A
    rw [card_image_of_injective _ inj,card_univ,Fintype.card_fin]
  refine ⟨A,univ_nonempty.image _,?_⟩
  intro N h
  have l : A ⊆ N := by
    intro E hE
    obtain ⟨i,_,rfl⟩ := mem_image.mp hE
    have u : (A.filter (fun G => inside G (p i))).Nonempty :=
      ⟨_,mem_filter.mpr ⟨mem_image_of_mem f (mem_univ i),(eq i i).mpr rfl⟩⟩
    have a : (1 : ℝ) ≤ (A.filter (fun G => inside G (p i))).card := by
      exact_mod_cast (card_pos.mpr u)
    obtain ⟨y,hy,fy⟩ := h.2 (p i) (by rw [c]; exact z.trans_le a)
    obtain ⟨j,_,rfl⟩ := mem_image.mp (h.1 hy)
    rw [← (eq j i).mp fy]
    exact hy
  exact b.trans (mul_le_mul_of_nonneg_left
    (by exact_mod_cast c.symm.le.trans (card_le_card l)) hp.le)

/-- 与对偶浅层复杂度相比较时使用向下取整的二进对数。 -/
def logInv (x : ℝ) := Nat.log 2 (2 + invAck x)

/-- 输入对象为互异椭圆，必须从这批椭圆中选出子族，覆盖所有严格重的点。 -/
theorem dual_log_lower (hl : 0 < lo) (hh : lo < hi) (hp : 0 < ε) (hu : ε < 1) :
    ∃ A : Finset (Bucket lo hi), A.Nonempty ∧
      ∀ N, DualNetStrict inside ε A N → (logInv (1/ε) : ℝ) < 1600000 * ε * N.card := by
  let d := logInv (1/ε)
  by_cases h : 24001 ≤ d
  · let s := d-1
    have hs : 24000 ≤ s := by unfold s; omega
    have m : 2^d ≤ 2+invAck (1/ε) := Nat.pow_log_le_self 2 (by omega)
    rw [show d = s+1 by unfold s; omega,pow_succ] at m
    have t := nat_le_two_pow s
    have e : 2^s+3+1 < invAck (1/ε) := by omega
    obtain ⟨A,ne,g⟩ := dual_large hl hh hp hs (invAck_gt.mp e)
    refine ⟨A,ne,fun N hn => ?_⟩
    have u : (logInv (1/ε) : ℝ) ≤ 2*s := by
      exact_mod_cast (show d ≤ 2*s by unfold s; omega)
    linarith only [u,g N hn]
  · obtain ⟨A,ne,g⟩ := dual_small hl hh hp hu
    have u : (logInv (1/ε) : ℝ) ≤ 24000 := by
      exact_mod_cast (show d ≤ 24000 by omega)
    exact ⟨A,ne,fun N hn => by linarith only [u,g N hn]⟩

theorem dual_log_at_least (hl : 0 < lo) (hh : lo < hi) (hp : 0 < ε) (hu : ε < 1) :
    ∃ A : Finset (Bucket lo hi), A.Nonempty ∧
      ∀ N, DualNetAtLeast inside ε A N → (logInv (1/ε) : ℝ) < 1600000 * ε * N.card := by
  obtain ⟨A,ne,h⟩ := dual_log_lower hl hh hp hu
  exact ⟨A,ne,fun N hn => h N hn.toStrict⟩


end
end EpsNets3D.TwoB
