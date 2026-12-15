module

public import EpsNetsAnalysis.Transversals.Menu.Local
public import EpsNetsAnalysis.Transversals.Menu.Compress

@[expose] public section

namespace EpsNets3D.Transversals.Menu
noncomputable section
open scoped Classical
open Finset Rows Multi Real

variable {I X T : Type} [LinearOrder T] {S U V : Finset I} {F H : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {a b c u v : ℝ}
  {m n r k p N d : ℕ} {G : Finset ℕ} {D E : X → ℝ}

variable {R : Point → I → Prop} {r₀ : ℕ}

theorem trim_price [Fintype X] {Y : X → ℝ} {l u' : I → ℝ}
    (g : ∀ i x, H i x ↔ F i x ∧ l i ≤ Y x ∧ Y x ≤ u' i)
    (a : ∀ i x, whole (band S l u' Y (r₀/2+1)) Y l u' i x ↔
      lo i ≤ band S l u' Y (r₀/2+1) x ∧ band S l u' Y (r₀/2+1) x ≤ hi i)
    (h : 0 < r) (q : r₀ ≤ r) :
    price S H (fun _ => 1) r ≤ price S
      (rect F (band S l u' Y (r₀/2+1)) lo hi) (fun _ => 1) (1/2*r) := by
  let p := r₀/2+1
  let y := band S l u' Y p
  let Q := rect F y lo hi
  have e (i x) : Q i x ↔ F i x ∧ whole y Y l u' i x :=
    and_congr_right fun _ => (a i x).symm
  obtain ⟨V,v,b⟩ := attain (by positivity : (0:ℝ) < 1/2*r) S Q (fun _ => 1)
  apply le_trans _ b.le
  apply Rows.Covers.le
  refine ⟨v.1,fun x u => ?_⟩
  have t : (1:ℝ)/2*r ≤ depth S Q (fun _ => 1) x := by
    have z := loss S F Y l u' (p:=p) (Nat.succ_pos _) x
    rw [depth_filter,sum_const,nsmul_eq_mul,mul_one] at u ⊢
    simp only [g,e] at u ⊢
    have q₁ : r ≤ (S.filter fun i => F i x ∧ l i ≤ Y x ∧ Y x ≤ u' i).card :=
      Nat.cast_le.mp u
    have q₂ : r ≤ 2*(S.filter fun i => F i x ∧ whole y Y l u' i x).card := by
      change (S.filter fun i => F i x ∧ l i ≤ Y x ∧ Y x ≤ u' i).card ≤
        (S.filter fun i => F i x ∧ whole y Y l u' i x).card + (r₀/2+1-1) at z
      omega
    rw [one_div,inv_mul_le_iff₀ (by norm_num : (0:ℝ) < 2)]
    exact_mod_cast q₂
  obtain ⟨i,m,hi⟩ := v.2 x t
  obtain ⟨f₁,f₂⟩ := (e i x).mp hi
  exact ⟨i,m,(g _ _).mpr ⟨f₁,f₂ x rfl⟩⟩

/-- 有限平面查询按端点秩压缩，再从树上的费用还原原始矩形覆盖。 -/
theorem selected [Fintype X] (q : X → Point) (v : ∀ i, AxisRect {p | R p i})
    (h : 0 < r₀) (b : ∀ r ∈ G, r₀ ≤ r) (a : 0 < d)
    (c : 2*S.card/(r₀/2+1) < (2^(2^k))^d) :
    (∑ r ∈ G, (price S (fun i x => R (q x) i) (fun _ => 1) r : ℝ)) ≤
      2*d*tariff G k*S.card := by
  choose l u e using vertical q v
  let Y := fun x => (q x).2
  let p := r₀/2+1
  let y := band S l u Y p
  have m (x) : y x < (2^(2^k))^d :=
    (Nat.div_le_div_right (level_bound S l u (Y x))).trans_lt c
  have mo : Monotone fun x => Rows.level S l u x / p :=
    fun _ _ t => Nat.div_le_div_right (level_mono S l u t)
  choose lo hi z using to_ends (whole_interval (Y:=Y) mo)
  have ps : ∀ r ∈ G, 0 < r := fun r i => h.trans_le (b r i)
  have con := local_rows I X ps k a lo hi (window_order q R)
    (S:=S) (w:=fun _ => 1) (fun _ _ => zero_le_one) m
  have con₁ := con.finish (show (0:ℝ) < 1/2 by norm_num)
  rw [sum_const,nsmul_eq_mul,mul_one] at con₁
  have t (r : ℕ) (i : r ∈ G) :=
    Nat.cast_le (α:=ℝ) |>.mpr (trim_price e z (ps _ i) (b _ i))
  apply (sum_le_sum t).trans
  linarith only [con₁]

theorem localized (v : ∀ i, AxisRect {p | R p i}) (S : Finset I) (n : 0 < S.card)
    (h : 0 < r₀) (b : ∀ r ∈ G, r₀ ≤ r) (a : 0 < d)
    (c : 2*S.card/(r₀/2+1) < (2^(2^k))^d) :
    (∑ r ∈ G, (smallestStrongNet R ((r:ℝ)/S.card) S : ℝ)) ≤
      2*d*tariff G k*S.card := by
  obtain ⟨q,u⟩ := representatives S R
  apply le_trans _ (selected q v h b a c)
  exact sum_le_sum fun r m => Nat.cast_le.mpr (to_net u (h.trans_le (b _ m)) n)

theorem samples (v : ∀ i, AxisRect {p | R p i}) {A : I → Prop} (P : Sites A N)
    (n : 0 < N) (h : 0 < r₀) (b : ∀ r ∈ G, r₀ ≤ r) (a : 0 < d)
    (c : 2*N/(r₀/2+1) < (2^(2^k))^d) :
    (∑ r ∈ G, (Multi.tau R P r : ℝ)) ≤ 2*d*tariff G k*N := by
  have z := P.property.1
  have j := localized v P.val (n.trans_eq z.symm) h b a (k:=k) (by rwa [z])
  rw [z] at j
  exact j

end
end EpsNets3D.Transversals.Menu
