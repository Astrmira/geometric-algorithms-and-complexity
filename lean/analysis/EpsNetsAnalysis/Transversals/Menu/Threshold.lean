module

public import EpsNetsAnalysis.Transversals.Menu.Window

@[expose] public section

namespace EpsNets3D.Transversals.Menu
noncomputable section
open scoped Classical
open Finset Multi Real RectDual

variable {N r n k d u v p r₀ r₁ : ℕ} {η a b c : ℝ} {G : Finset ℕ}

def cut (N : ℕ) := ⌈log (2*(N:ℝ))/log 2⌉₊

def score (N r : ℕ) := Multi.peak (RectDual.demand (N:=N)) r

theorem family (h : 0 < u) (q : v ≤ N) (l : u ≤ v) :
    Multi.Family N (Icc u v) (RectDual.demand (N:=N)) :=
  Multi.sites RectDual.test (fun _ => True) ((h.trans_le l).trans_le q)
    (fun _ i => h.trans_le (mem_Icc.mp i).1)

theorem positive (h : 0 < r) (q : r ≤ N) : 1 ≤ score N r := by
  have n := h.trans_le q
  let L : BinaryGrid.Label := (0,0,0)
  let g := fun j => replica 1 (L,j)
  have inj : Set.InjOn g ↑(range N) := by
    have e (j : ℕ) (t : j ∈ range N) : (L,j) ∈ BinaryGrid.labels 1 ×ˢ range N :=
      mem_product.mpr ⟨by simp [L],t⟩
    intro i a j b t
    exact congrArg Prod.snd (RectDual.injective 1 N (e i a) (e j b) t)
  let S := (range N).image g
  have hs : S.card = N := (card_image_of_injOn inj).trans (card_range _)
  let P : Sample N := ⟨S,hs,fun _ _ => trivial⟩
  have full : S.filter (test (sample (0,0))) = S := by
    apply filter_eq_self.mpr
    intro a u
    obtain ⟨j,_,rfl⟩ := mem_image.mp u
    exact (replica_iff _ _ _).mpr (by simp [BinaryGrid.hit,L])
  have t : demand P r ≤ score N r :=
    le_csSup ((family h q le_rfl).bounded (mem_Icc.mpr ⟨le_rfl,le_rfl⟩)) ⟨P,rfl⟩
  obtain ⟨V,b,e⟩ := Grid.least test (by positivity : (0:ℝ) < r/N)
    (card_pos.mp (n.trans_eq hs.symm))
  have a : (r:ℝ)/N*S.card ≤ (S.filter (test (sample (0,0)))).card := by
    rw [full,hs,div_mul_cancel₀ _ (by positivity)]
    exact_mod_cast q
  obtain ⟨i,j,_⟩ := b.2 _ a
  exact (card_pos.mpr ⟨i,j⟩).trans_le (e.le.trans t)

theorem lower_all (h : 0 < r) (q : r ≤ N) :
    min (N:ℝ) ((N:ℝ)/r * width N r) ≤ 64*(score N r:ℝ) := by
  have z := h.trans_le q
  by_cases a : 4 ≤ (N:ℝ)/r
  · have b := RectDual.lower z h a
    rw [div_le_iff₀ (by norm_num),mul_comm] at b
    exact b
  have l := log_le_sub_one_of_pos (show (0:ℝ)< N/r by positivity)
  have t : (1:ℝ) ≤ score N r := by exact_mod_cast positive h q
  apply (min_le_right _ _).trans
  unfold width
  have t₁ := (lt_of_not_ge a).le
  have t₂ : (0:ℝ) ≤ N/r := by positivity
  apply (mul_le_mul_of_nonneg_left (show 1+log ((N:ℝ)/r) ≤ N/r by linarith) t₂).trans
  exact (mul_le_mul t₁ t₁ t₂ (by norm_num)).trans (by linarith)

theorem score_le (h : 0 < r) (q : r ≤ N) : score N r ≤ N := by
  let : Nonempty (Sample N) := RectDual.admit N
  exact (family h q le_rfl).peak_le (mem_Icc.mpr ⟨le_rfl,le_rfl⟩)

theorem cut_ge (N : ℕ) (n : 0 < N) : width N 1 ≤ (cut N:ℝ) := by
  have t : (1:ℝ) ≤ N := by exact_mod_cast n
  unfold width cut
  rw [Nat.cast_one,div_one,log_mul (by norm_num) (by positivity)]
  apply le_trans _ (Nat.le_ceil _)
  rw [le_div_iff₀ (log_pos (by norm_num))]
  nlinarith [mul_le_mul_of_nonneg_left (show log 2 ≤ 1 by linarith [log_two_lt_d9])
    (log_nonneg t)]

theorem cut_lt (N : ℕ) (n : 0 < N) : (cut N:ℝ) ≤ 3*width N 1 := by
  have a : (1:ℝ) ≤ N := by exact_mod_cast n
  have b := log_nonneg a
  unfold cut width
  rw [Nat.cast_one,div_one,log_mul (by norm_num) (by positivity)]
  have z := log_pos (by norm_num : (1:ℝ)<2)
  apply (Nat.ceil_lt_add_one (div_nonneg (add_nonneg z.le b) z.le)).le.trans
  rw [←le_sub_iff_add_le,div_le_iff₀ z]
  nlinarith [mul_le_mul_of_nonneg_left (show 1/2 ≤ log 2 by linarith [log_two_gt_d9]) b]

theorem wide (h : 0 < r) (e : r ≤ N) (q : cut N ≤ r) :
    (N:ℝ)/r * width N r ≤ 64*(score N r:ℝ) := by
  have f : width N r ≤ (r:ℝ) :=
    (width_anti (N:=N) Nat.one_pos h e).trans ((cut_ge _ (h.trans_le e)).trans (Nat.cast_le.mpr q))
  have t := lower_all h e
  rw [min_eq_right (by rw [div_mul_eq_mul_div,div_le_iff₀ (by positivity)]; exact
    mul_le_mul_of_nonneg_left f (by positivity))] at t
  exact t

end
end EpsNets3D.Transversals.Menu
