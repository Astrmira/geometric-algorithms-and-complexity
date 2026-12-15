module

public import EpsNetsAnalysis.Transversals.Remaining.RowTable

@[expose] public section
namespace EpsNets3D.Transversals.HalfPrice
open Finset
open scoped Classical
noncomputable section

structure Data (I J : Type) where
  a : I → ℝ
  b : I → ℝ
  x : J → ℝ
  y : J → ℝ

variable {I J : Type} {d : Data I J} {T : Finset J} {S : Finset I}
  {i k l u : I} {v w : J}

def Data.score (d : Data I J) (i : I) (v : J) := d.a i*d.x v + d.b i*d.y v
def Data.level (d : Data I J) (i : I) (r : ℝ) := d.a i + d.b i*r
def Data.rank (d : Data I J) (v : J) := d.y v / d.x v

theorem Data.factor (d : Data I J) (n : d.x v ≠ 0) (i : I) :
    d.score i v = d.level i (d.rank v)*d.x v := by
  unfold score level rank
  field_simp

theorem linear_order {a b p q r : ℝ} (h : p ≤ q) (g : q ≤ r)
    (s : 0 ≤ a+b*p) (t : 0 ≤ a+b*r) : 0 ≤ a+b*q := by
  rcases le_total 0 b with c|c <;> nlinarith

theorem Data.on_side (d : Data I J) (h : (∀ v ∈ T, 0 < d.x v) ∨ (∀ v ∈ T, d.x v < 0)) :
    Between d.score d.rank T := by
  intro i k v mv w mw t mt a b x z
  have g (u) (m : u ∈ T) : d.x u ≠ 0 :=
    h.elim (fun f => (f u m).ne') (fun f => (f u m).ne)
  rw [d.factor (g v mv),d.factor (g v mv)] at x
  rw [d.factor (g t mt),d.factor (g t mt)] at z
  rw [d.factor (g w mw),d.factor (g w mw)]
  rcases h with pos|neg
  · have r := le_of_mul_le_mul_right x (pos _ mv)
    have s := le_of_mul_le_mul_right z (pos _ mt)
    apply mul_le_mul_of_nonneg_right _ (pos _ mw).le
    unfold level at *
    linarith [linear_order (a:=d.a i-d.a k) (b:=d.b i-d.b k) a b (by linarith) (by linarith)]
  have r : d.level i (d.rank v) ≤ d.level k (d.rank v) := by
    by_contra! f; exact (mul_lt_mul_of_neg_right f (neg _ mv)).not_ge x
  have s : d.level i (d.rank t) ≤ d.level k (d.rank t) := by
    by_contra! f; exact (mul_lt_mul_of_neg_right f (neg _ mt)).not_ge z
  apply mul_le_mul_of_nonpos_right _ (neg _ mw).le
  unfold level at *
  linarith [linear_order (a:=d.a k-d.a i) (b:=d.b k-d.b i) a b (by linarith) (by linarith)]

def Data.missed (d : Data I J) (l u : I) (T : Finset J) :=
  T.filter fun t => d.score l t ≤ 1 ∧ d.score u t ≤ 1

def Extreme (d : Data I J) (l u : I) (S : Finset I) :=
  ∀ i ∈ S, d.b l ≤ d.b i ∧ d.b i ≤ d.b u

theorem Extreme.vertical (e : Extreme d l u S) (m : i ∈ S) (q : ℝ) :
    d.b i*q ≤ d.b l*q ∨ d.b i*q ≤ d.b u*q := by
  rcases le_total 0 q with p|p
  · exact .inr (mul_le_mul_of_nonneg_right (e i m).2 p)
  exact .inl (mul_le_mul_of_nonpos_right (e i m).1 p)

theorem Extreme.away (e : Extreme d l u S) (s : Serves d.score S T)
    (h : v ∈ d.missed l u T) : d.x v ≠ 0 := by
  obtain ⟨m,a,b⟩ := mem_filter.mp h
  obtain ⟨i,mi,r⟩ := s v m
  intro z
  simp only [Data.score,z,mul_zero,zero_add] at a b r
  rcases e.vertical mi (d.y v) with y|y <;> linarith

-- 两个极值候选都错过的目标，若分处两侧，则不能再被同一中间候选同时覆盖。
theorem Extreme.separate (e : Extreme d l u S) (m : i ∈ S)
    (h : v ∈ d.missed l u T) (g : w ∈ d.missed l u T)
    (p : 0 < d.x v) (n : d.x w < 0) (a : 1 < d.score i v) (b : 1 < d.score i w) :
    False := by
  let q := d.x v*d.y w-d.x w*d.y v
  have r (k : I) (x : d.score k v ≤ 1) (y : d.score k w ≤ 1) : d.b k*q < d.b i*q := by
    have f := mul_lt_mul_of_pos_left (y.trans_lt b) p
    have t := mul_lt_mul_of_neg_left (x.trans_lt a) n
    unfold Data.score at f t
    unfold q
    linarith only [f,t]
  obtain ⟨_,c,s⟩ := mem_filter.mp h
  obtain ⟨_,t,j⟩ := mem_filter.mp g
  rcases e.vertical m q with z|z
  · exact (r l c t).not_ge z
  exact (r u s j).not_ge z

end
end EpsNets3D.Transversals.HalfPrice
