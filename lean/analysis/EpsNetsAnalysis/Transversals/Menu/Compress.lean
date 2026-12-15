module

public import EpsNetsAnalysis.Transversals.Rows.Actual

@[expose] public section

namespace EpsNets3D.Transversals.Menu
noncomputable section
open scoped Classical
open Finset Rows Real

variable {I X T : Type} [LinearOrder T] {S U V : Finset I} {F H : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {a b c u v : ℝ}
  {m n r k p N d : ℕ} {G : Finset ℕ} {D E : X → ℝ}

variable {l u' : I → ℝ} {Y : X → ℝ} {i : I}

def band (S : Finset I) (l u : I → ℝ) (Y : X → ℝ) (p : ℕ) (x : X) :=
  Rows.level S l u (Y x) / p

def whole (y : X → ℕ) (Y : X → ℝ) (l u : I → ℝ) (i : I) (x : X) :=
  ∀ z, y z = y x → l i ≤ Y z ∧ Y z ≤ u i

theorem whole_interval (h : Monotone fun x => Rows.level S l u' x / p) :
    Intervals (whole (band S l u' Y p) Y l u') (band S l u' Y p) := by
  intro i a b c e f w v x t
  constructor
  · rcases e.eq_or_lt with k|k
    · exact (w x (t.trans k.symm)).1
    have z : Y a ≤ Y x := by
      by_contra! r
      exact (k.trans_eq t.symm).not_ge (h r.le)
    exact (w a rfl).1.trans z
  rcases f.eq_or_lt with k|k
  · exact (v x (t.trans k)).2
  have z : Y x ≤ Y c := by
    by_contra! r
    exact (t.trans_lt k).not_ge (h r.le)
  exact z.trans (v c rfl).2

theorem to_ends [Fintype X] (e : Intervals F y) (i : I) :
    ∃ a b : ℕ, ∀ x, F i x ↔ a ≤ y x ∧ y x ≤ b := by
  let A := univ.filter (F i)
  have mem (x) : x ∈ A ↔ F i x := by simp [A]
  rcases A.eq_empty_or_nonempty with t|t
  · refine ⟨1,0,fun x => iff_of_false ?_ ?_⟩
    · exact fun h => notMem_empty x (t ▸ (mem x).mpr h)
    omega
  obtain ⟨a,ha,ua⟩ := exists_min_image A y t
  obtain ⟨b,hb,ub⟩ := exists_max_image A y t
  exact ⟨y a,y b,fun x => ⟨fun u => ⟨ua _ ((mem x).mpr u),ub _ ((mem x).mpr u)⟩,
    fun u => e i a x b u.1 u.2 ((mem a).mp ha) ((mem b).mp hb)⟩⟩

theorem band_width {x z : X} (p₀ : 0 < p)
    (eq : band S l u' Y p x = band S l u' Y p z) :
    Rows.level S l u' (Y z) ≤ Rows.level S l u' (Y x) + (p-1) := by
  unfold band at eq
  have k := Nat.mod_add_div (Rows.level S l u' (Y x)) p
  rw [eq] at k
  have b := Nat.mod_add_div (Rows.level S l u' (Y z)) p
  have m := Nat.mod_lt (Rows.level S l u' (Y z)) p₀
  omega

/-- 同组的端点秩之差支付全部部分覆盖损失，同值端点无需拆开。 -/
theorem loss [Fintype X] (S : Finset I) (F : I → X → Prop) (Y : X → ℝ)
    (l u : I → ℝ) (p₀ : 0 < p) (x : X) :
    (S.filter fun i => F i x ∧ l i ≤ Y x ∧ Y x ≤ u i).card ≤
    (S.filter fun i => F i x ∧ whole (band S l u Y p) Y l u i x).card + (p-1) := by
  let y := band S l u Y p
  let A := univ.filter fun z => y z = y x
  have ex : A.Nonempty := ⟨x,mem_filter.mpr ⟨mem_univ _,rfl⟩⟩
  obtain ⟨a,ha,da⟩ := exists_min_image A Y ex
  obtain ⟨b,hb,db⟩ := exists_max_image A Y ex
  let L := fun z => S.filter fun i => l i ≤ Y z
  let U := fun z => S.filter fun i => u i < Y z
  have ab := da b hb
  have la : L a ⊆ L b := lower_sub ab
  have ua : U a ⊆ U b := upper_sub ab
  have eq : y a = y b := (mem_filter.mp ha).2.trans (mem_filter.mp hb).2.symm
  have width := band_width p₀ eq
  change (L b).card + (U b).card ≤ (L a).card + (U a).card + (p-1) at width
  have cost : ((L b \ L a) ∪ (U b \ U a)).card ≤ p-1 := by
    apply (card_union_le _ _).trans
    rw [card_sdiff_of_subset la,card_sdiff_of_subset ua]
    have al := card_le_card la
    have au := card_le_card ua
    omega
  refine le_trans (card_le_card ?_) ((card_union_le _ _).trans (Nat.add_le_add_left cost _))
  intro i hi
  obtain ⟨m,v,lv,uv⟩ := mem_filter.mp hi
  by_cases e : whole y Y l u i x
  · exact mem_union_left _ (mem_filter.mpr ⟨m,v,e⟩)
  apply mem_union_right
  unfold whole at e
  push Not at e
  obtain ⟨z,g,k⟩ := e
  have z₀ : z ∈ A := mem_filter.mpr ⟨mem_univ _,g⟩
  have x₀ : x ∈ A := mem_filter.mpr ⟨mem_univ _,rfl⟩
  by_cases t : l i ≤ Y z
  · exact mem_union_right _ (mem_sdiff.mpr ⟨mem_filter.mpr ⟨m,(k t).trans_le (db z z₀)⟩,
      fun h => (mem_filter.mp h).2.not_ge ((da x x₀).trans uv)⟩)
  exact mem_union_left _ (mem_sdiff.mpr ⟨mem_filter.mpr ⟨m,lv.trans (db x x₀)⟩,
      fun h => t ((mem_filter.mp h).2.trans (da z z₀))⟩)

end
end EpsNets3D.Transversals.Menu
