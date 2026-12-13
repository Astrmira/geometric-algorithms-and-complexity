module

public import EpsNetsAnalysis.TwoB.ChartGrowth

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {P : Type} [Fintype P] {ε l h : ℝ}

def rescale (l : ℝ) (p : Pt) : Pt := (p.1/l,p.2)
def rescaleE (l : ℝ) (u : 0 < l) (E : Ell) : Ell :=
  ⟨E.cx/l,E.cy,E.a/l,E.b,div_pos E.a_pos u,E.b_pos⟩

theorem rescale_hit (u : 0 < l) (E : Ell) (c : Bool) (p : Pt) :
    hit c (rescaleE l u E) (rescale l p) ↔ hit c E p := by
  have e : (p.1/l-E.cx/l)/(E.a/l) = (p.1-E.cx)/E.a := by
    have a := E.a_pos
    field_simp
  simp only [hit,radialSq,rescaleE,rescale,e]

theorem rescale_rows (q : P → Pt) (u : 0 < l) {E : Ell} {N : Finset P}
    (a : CoversRows (rescale l ∘ q) ε N (rescaleE l u E)) : CoversRows q ε N E := by
  intro c b
  have e : onRows (rescale l ∘ q) (rescaleE l u E) c = onRows q E c := by
    ext
    simp only [mem_onRows,Function.comp_apply,rescale_hit]
  obtain ⟨x,hx,r⟩ := a c (by rwa [e])
  exact ⟨x,hx,(rescale_hit u _ _ _).mp r⟩

theorem CoversRows.incl {q : P → Pt} {N T : Finset P} {E : Ell}
    (a : CoversRows q ε N E) (s : N ⊆ T) : CoversRows q ε T E := by
  intro c h
  obtain ⟨x,hx,r⟩ := a c h
  exact ⟨x,s hx,r⟩

theorem single (q : P → Pt) (ne : 0 < Fintype.card P) (ep : 0 < ε) (u : 0 < l) :
    ∃ N : Finset P, (∀ E : Ell, l*E.b ≤ E.a → E.a ≤ 2*l*E.b → CoversRows q ε N E) ∧
      ε*N.card ≤ (absolute:ℝ)*invAck (1/ε) := by
  obtain ⟨N,h,d⟩ := normal_net (rescale l ∘ q) ne ep
  refine ⟨N,?_,d⟩
  intro E a b
  apply rescale_rows q u
  apply h
  change E.b ≤ E.a/l ∧ E.a/l ≤ 2*E.b
  exact ⟨(le_div_iff₀ u).mpr (by linarith only [a]),
    (div_le_iff₀ u).mpr (by linarith only [b])⟩

theorem multiscale (q : P → Pt) (ne : 0 < Fintype.card P) (ep : 0 < ε)
    (u : 0 < l) (j : ℕ) :
    ∃ N : Finset P, (∀ E : Ell, l*E.b ≤ E.a → E.a ≤ 2^(j+1)*l*E.b → CoversRows q ε N E) ∧
      ε*N.card ≤ ((j:ℝ)+1)*((absolute:ℝ)*invAck (1/ε)) := by
  induction j with
  | zero => simpa only [Nat.cast_zero,zero_add,one_mul,pow_one] using single q ne ep u
  | succ j ih =>
    obtain ⟨N,h,b⟩ := ih
    obtain ⟨T,g,d⟩ := single q ne ep (show 0 < 2^(j+1)*l by positivity)
    refine ⟨N ∪ T,?_,?_⟩
    · intro E a m
      rcases le_total E.a (2^(j+1)*l*E.b) with v|v
      · exact (h E a v).incl subset_union_left
      · rw [pow_succ' 2 (j+1),mul_assoc 2] at m
        exact (g E v m).incl subset_union_right
    · have c : ((N ∪ T).card:ℝ) ≤ N.card + (T.card:ℝ) := by exact_mod_cast card_union_le N T
      rw [Nat.cast_succ]
      apply (mul_le_mul_of_nonneg_left c ep.le).trans
      rw [mul_add,add_mul,one_mul]
      exact add_le_add b d

abbrev Window (l h : ℝ) :=
  { E : SemiAxisEllipse2 ℝ // l * E.b ≤ E.a ∧ E.a ≤ h * E.b }

def windowHit (A : Window l h × Bool) (p : Pt) := hit A.2 A.1.val p

theorem count_subtype (S : Finset Pt) (E : Ell) (c : Bool) :
    (onRows (Subtype.val : ↥S → Pt) E c).card = (S.filter (hit c E)).card := by
  have e : (onRows (Subtype.val : ↥S → Pt) E c).image Subtype.val =
      S.filter (hit c E) := by
    ext x
    constructor
    · intro a
      obtain ⟨w,u,rfl⟩ := mem_image.mp a
      exact mem_filter.mpr ⟨w.property,mem_onRows.mp u⟩
    · intro a
      obtain ⟨u,r⟩ := mem_filter.mp a
      exact mem_image.mpr ⟨⟨x,u⟩,mem_onRows.mpr r,rfl⟩
  rw [← e,card_image_of_injective _ Subtype.val_injective]

theorem net_window_steps (u : 0 < l) (ep : 0 < ε) (j : ℕ) (hi : h ≤ 2^(j+1)*l)
    (S : Finset Pt) (ne : S.Nonempty) :
    ∃ N, StrongNetAtLeast (windowHit (l := l) (h := h)) ε S N ∧
      ε*N.card ≤ ((j:ℝ)+1)*((absolute:ℝ)*invAck (1/ε)) := by
  have n : 0 < Fintype.card ↥S := by rw [Fintype.card_coe]; exact card_pos.mpr ne
  obtain ⟨T,g,d⟩ := multiscale (Subtype.val : ↥S → Pt) n ep u j
  refine ⟨T.image Subtype.val,⟨?_,?_⟩,by rwa [card_image_of_injective _ Subtype.val_injective]⟩
  · intro x a
    obtain ⟨z,_,rfl⟩ := mem_image.mp a
    exact z.property
  · rintro ⟨E,c⟩ a
    have b := E.property.2.trans (mul_le_mul_of_nonneg_right hi E.val.b_pos.le)
    obtain ⟨x,y,v⟩ := g E.val E.property.1 b c (by rw [Fintype.card_coe,count_subtype]; exact a)
    exact ⟨x.val,mem_image_of_mem _ y,v⟩

/-- 同一张原始网可同时处理开椭圆和闭椭圆。 -/
theorem net_window (u : 0 < l) (v : l < h) :
    ∃ C : ℝ, 0 < C ∧ ∀ ε : ℝ, 0 < ε → ∀ S : Finset Pt, S.Nonempty →
      ∃ N, StrongNetAtLeast (windowHit (l := l) (h := h)) ε S N ∧
        (N.card:ℝ) ≤ C*invAck (1/ε)/ε := by
  obtain ⟨j,_,w⟩ := exists_nat_pow_near (x := h/l) (y := (2:ℝ))
    ((le_div_iff₀ u).mpr (by linarith only [v])) (by norm_num)
  have a : h ≤ 2^(j+1)*l := (div_le_iff₀ u).mp w.le
  let D : ℝ := ((j:ℝ)+1)*absolute
  have d : 0 ≤ D := mul_nonneg (by positivity) (Nat.cast_nonneg _)
  refine ⟨D+1,by linarith only [d],?_⟩
  intro ε ep S ne
  obtain ⟨N,g,b⟩ := net_window_steps u ep j a S ne
  refine ⟨N,g,(le_div_iff₀ ep).mpr ?_⟩
  rw [mul_comm _ ε]
  rw [← mul_assoc] at b
  exact b.trans (mul_le_mul_of_nonneg_right (le_add_of_nonneg_right zero_le_one)
    (Nat.cast_nonneg _))

end
end EpsNets3D.TwoB.Upper
